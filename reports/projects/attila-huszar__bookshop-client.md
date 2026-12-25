# attila-huszar/bookshop-client

The scan reported no problems. 23 of the 2,592 checks stayed open.

| | |
|---|---|
| Project | [attila-huszar/bookshop-client](https://github.com/attila-huszar/bookshop-client) |
| Commit | [`e9db298`](https://github.com/attila-huszar/bookshop-client/tree/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 348 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,592 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,371 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 198 | The rule does not concern this place or the installed version |
| **Total** | **2,592** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [attila-huszar__bookshop-client.csv](attila-huszar__bookshop-client.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-013` | [src/hooks/useMediaQuery.ts:17](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/hooks/useMediaQuery.ts#L17) | Unresolved argument of react#useSyncExternalStore |
| 2 | `REACT-014` | [src/hooks/useMediaQuery.ts:17](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/hooks/useMediaQuery.ts#L17) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-ROUTER-008` | [src/routes/loaders/checkoutLoader.ts:22](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/routes/loaders/checkoutLoader.ts#L22) | A condition decides whether react-router#replace runs |
| 4 | `REACT-ROUTER-008` | [src/routes/loaders/checkoutLoader.ts:33](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/routes/loaders/checkoutLoader.ts#L33) | A condition decides whether react-router#replace runs |
| 5 | `REACT-ROUTER-008` | [src/routes/loaders/checkoutLoader.ts:50](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/routes/loaders/checkoutLoader.ts#L50) | A condition decides whether react-router#replace runs |
| 6 | `REACT-ROUTER-008` | [src/routes/loaders/checkoutLoader.ts:58](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/routes/loaders/checkoutLoader.ts#L58) | A condition decides whether react-router#replace runs |
| 7 | `REACT-ROUTER-010` | [src/pages/Product/Product.test.tsx:29](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/pages/Product/Product.test.tsx#L29) | Cannot verify react-router#RouterProvider router |
| 8 | `REACT-ROUTER-010` | [src/routes/Routes.tsx:149](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/routes/Routes.tsx#L149) | Cannot verify react-router#RouterProvider router |
| 9 | `REACT-ROUTER-010` | [src/routes/loaders/appLoader.test.tsx:65](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/routes/loaders/appLoader.test.tsx#L65) | Cannot verify react-router#RouterProvider router |
| 10 | `RTK-001` | [src/store/store.ts:25](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/store/store.ts#L25) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 11 | `RTK-009` | [src/store/slices/auth.ts:10](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/store/slices/auth.ts#L10) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 12 | `RTK-009` | [src/store/slices/books.ts:28](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/store/slices/books.ts#L28) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 13 | `RTK-009` | [src/store/slices/cart.ts:10](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/store/slices/cart.ts#L10) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 14 | `RTK-009` | [src/store/slices/cms.ts:16](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/store/slices/cms.ts#L16) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 15 | `RTK-009` | [src/store/slices/orders.ts:12](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/store/slices/orders.ts#L12) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 16 | `RTK-009` | [src/store/slices/payment.ts:16](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/store/slices/payment.ts#L16) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 17 | `RTK-016` | [src/store/api/bookshopApi.ts:36](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/store/api/bookshopApi.ts#L36) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 18 | `TLUE-012` | [src/pages/CMS/components/Orders/OrderEditForm.test.tsx:117](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/pages/CMS/components/Orders/OrderEditForm.test.tsx#L117) | A condition decides whether @testing-library/user-event#default.setup runs |
| 19 | `TLUE-023` | [src/pages/CMS/components/Orders/OrderEditForm.test.tsx:117](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/pages/CMS/components/Orders/OrderEditForm.test.tsx#L117) | A condition decides whether @testing-library/user-event#default.setup runs |
| 20 | `TLUE-029` | [src/pages/CMS/components/Orders/OrderEditForm.test.tsx:117](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/pages/CMS/components/Orders/OrderEditForm.test.tsx#L117) | A condition decides whether @testing-library/user-event#default.setup runs |
| 21 | `VITE-007` | [vite.config.ts:8](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/vite.config.ts#L8) | Unresolved argument of vite#loadEnv |
| 22 | `YUP-002` | [src/validation/orderSchemas.ts:42](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/validation/orderSchemas.ts#L42) | Unresolved argument of yup#array |
| 23 | `YUP-002` | [src/validation/orderSchemas.ts:63](https://github.com/attila-huszar/bookshop-client/blob/e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9/src/validation/orderSchemas.ts#L63) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.14 | 0 | 1,059 | 3 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 832 | 0 | 193 |
| `vitest` | 5.1.2 | 0 | 243 | 0 | 0 |
| `react` | 19.3.1 | 0 | 112 | 2 | 0 |
| `react-i18next` | 18.0.3 | 0 | 71 | 0 | 0 |
| `@reduxjs/toolkit` | 2.16.0 | 0 | 31 | 8 | 0 |
| `react-router` | 8.5.3 | 0 | 11 | 7 | 0 |
| `yup` | 1.7.1 | 0 | 2 | 2 | 4 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `i18next` | 27.2.10 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 1 | 1 | 0 |
| **Total** | | **0** | **2,371** | **23** | **198** |

<details>
<summary>Results by rule (81 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 22 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 11 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 34 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 39 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 2 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 69 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 4 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 3 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 3 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 3 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 6 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 6 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 6 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 6 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 4 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 4 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 101 | 0 | 55 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 54 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 156 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 54 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 55 | 0 | 101 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 17 | 0 | 37 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 91 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 92 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 156 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 54 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 193 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 32 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 7 | 0 | 0 |
| [`TLUE-006`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 161 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 36 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 178 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 100 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 15 | 1 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 28 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 10 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 9 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 15 | 1 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 10 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 49 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 49 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 15 | 1 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 128 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 13 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 10 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 123 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 54 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 53 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 12 | 0 | 0 |
| [`YUP-001`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L32-L38) | 0 | 2 | 0 | 0 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 2 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 2 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@react-oauth/google`, `@rolldown/plugin-babel`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@testing-library/jest-dom`, `@trivago/prettier-plugin-sort-imports`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript/native`, `@vitest/coverage-istanbul`, `@vitest/eslint-plugin`, `@vitest/ui`, `babel-plugin-react-compiler`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-testing-library`, `formik`, `globals`, `i18next-locize-backend`, `jiti`, `jsdom`, `ky`, `lottie-react`, `prettier`, `rc-slider`, `react-error-boundary`, `react-hot-toast`, `react-redux`, `styled-components`, `swiper`, `typescript`, `typescript-eslint`, `vite-plugin-svgr`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/attila-huszar/bookshop-client.git
cd bookshop-client
git checkout e9db298ca26ee2ae7990f6a7d6ed82957aed1cd9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
