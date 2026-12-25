# dusansimic/kako-pomoci

The scan reported no problems. 15 of the 1,087 checks stayed open.

| | |
|---|---|
| Project | [dusansimic/kako-pomoci](https://github.com/dusansimic/kako-pomoci) |
| Commit | [`3b9c7e8`](https://github.com/dusansimic/kako-pomoci/tree/3b9c7e81adcad98dab1518f95e432aa169261119) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 186 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,087 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,059 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **1,087** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dusansimic__kako-pomoci.csv](dusansimic__kako-pomoci.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-009` | [web/src/features/panel/components/donations-chart.tsx:24](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/features/panel/components/donations-chart.tsx#L24) | Unresolved argument of date-fns#parseISO |
| 2 | `REACT-I18NEXT-001` | [web/src/app/providers.tsx:32](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/app/providers.tsx#L32) | Cannot verify react-i18next#I18nextProvider i18n |
| 3 | `REACT-I18NEXT-001` | [web/src/pages/status-pages.test.tsx:22](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/pages/status-pages.test.tsx#L22) | Cannot verify react-i18next#I18nextProvider i18n |
| 4 | `REACT-ROUTER-005` | [web/src/app/create-app.ts:48](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/app/create-app.ts#L48) | A condition decides whether react-router#createMemoryRouter runs |
| 5 | `REACT-ROUTER-005` | [web/src/app/create-app.ts:49](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/app/create-app.ts#L49) | A condition decides whether react-router#createBrowserRouter runs |
| 6 | `REACT-ROUTER-008` | [web/src/features/auth/api.ts:41](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/features/auth/api.ts#L41) | Unresolved argument of react-router#redirect |
| 7 | `REACT-ROUTER-010` | [web/src/App.tsx:13](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/App.tsx#L13) | Cannot verify react-router#RouterProvider router |
| 8 | `REACT-ROUTER-010` | [web/src/pages/status-pages.test.tsx:23](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/pages/status-pages.test.tsx#L23) | Cannot verify react-router#RouterProvider router |
| 9 | `REACT-ROUTER-010` | [web/src/test/render-route.tsx:27](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/test/render-route.tsx#L27) | Cannot verify react-router#RouterProvider router |
| 10 | `REACT-ROUTER-010` | [web/src/test/render.tsx:25](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/test/render.tsx#L25) | Cannot verify react-router#RouterProvider router |
| 11 | `REACT-ROUTER-010` | [web/src/test/render.tsx:45](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/test/render.tsx#L45) | Cannot verify react-router#RouterProvider router |
| 12 | `REACT-ROUTER-012` | [web/src/app/create-app.ts:49](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/app/create-app.ts#L49) | A condition decides whether react-router#createBrowserRouter runs |
| 13 | `REACT-ROUTER-013` | [web/src/app/create-app.ts:48](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/app/create-app.ts#L48) | A condition decides whether react-router#createMemoryRouter runs |
| 14 | `TQ-FORM-016` | [web/src/features/panel/components/emergency-form.tsx:215](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/features/panel/components/emergency-form.tsx#L215) | A condition decides whether @tanstack/react-form#useForm runs |
| 15 | `TQ-QUERY-002` | [web/src/app/providers.tsx:34](https://github.com/dusansimic/kako-pomoci/blob/3b9c7e81adcad98dab1518f95e432aa169261119/web/src/app/providers.tsx#L34) | Cannot verify @tanstack/react-query#QueryClientProvider client |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.15 | 0 | 429 | 0 | 0 |
| `react` | 19.3.1 | 0 | 219 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 167 | 0 | 12 |
| `react-i18next` | 18.0.3 | 0 | 93 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 74 | 0 | 0 |
| `@tanstack/react-form` | 1.33.6 | 0 | 28 | 1 | 0 |
| `react-router` | 8.5.4 | 0 | 14 | 10 | 0 |
| `vitest` | 5.1.2 | 0 | 13 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `zustand` | 5.1.0 | 0 | 6 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 5 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 3 | 1 | 0 |
| `@tanstack/react-query` | 5.108.7 | 0 | 2 | 1 | 0 |
| `i18next` | 27.2.12 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,059** | **15** | **13** |

<details>
<summary>Results by rule (61 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 0 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 5 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 48 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 48 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 108 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 4 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 2 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 93 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 3 | 2 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 5 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 5 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 3 | 1 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 3 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 12 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 12 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 12 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 25 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 105 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 12 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 105 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 51 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 45 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 9 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 45 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 37 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 37 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 45 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 51 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 12 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 12 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 7 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 12 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 62 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@bufbuild/protobuf`, `@bufbuild/protoc-gen-es`, `@connectrpc/connect`, `@connectrpc/connect-query`, `@connectrpc/connect-web`, `@eslint/js`, `@fontsource-variable/inter`, `@playwright/test`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/geojson`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `class-variance-authority`, `cn`, `eslint`, `eslint-plugin-playwright`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `happy-dom`, `lucide-react`, `maplibre-gl`, `prettier`, `prettier-plugin-tailwindcss`, `recharts`, `shadcn`, `sonner`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dusansimic/kako-pomoci.git
cd kako-pomoci
git checkout 3b9c7e81adcad98dab1518f95e432aa169261119
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
