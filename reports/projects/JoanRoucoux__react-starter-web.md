# JoanRoucoux/react-starter-web

The scan reported no problems. 18 of the 217 checks stayed open.

| | |
|---|---|
| Project | [JoanRoucoux/react-starter-web](https://github.com/JoanRoucoux/react-starter-web), "Ready-to-use React 19 starter with TanStack Query, React Router, i18next, Tailwind CSS, Orval, Vitest, Playwright and Sheriff." |
| Commit | [`308ab14`](https://github.com/JoanRoucoux/react-starter-web/tree/308ab140fa1b128592a5cbb98f1abfbec0f10daf) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 89 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 217 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 194 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **217** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JoanRoucoux__react-starter-web.csv](JoanRoucoux__react-starter-web.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 3 | Usually a project-wide gap, listed below, keeps these checks open. |
| **Total** | **18** | |

The scan also recorded these project-wide gaps:

- Syntax error TS1005 ([.generator/templates/src/app/features/\_\_feature\_\_/\_\_feature\_\_-routes.tsx:10](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/features/__feature__/__feature__-routes.tsx#L10))
- Syntax error TS1109 ([.generator/templates/src/app/features/\_\_feature\_\_/\_\_feature\_\_-page.spec.tsx:9](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/features/__feature__/__feature__-page.spec.tsx#L9))
- Syntax error TS1005 ([.generator/templates/src/app/app-routes.tsx:10](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/app-routes.tsx#L10))
- Syntax error TS1128 ([.generator/templates/src/app/app-routes.tsx:5](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/app-routes.tsx#L5))
- Syntax error TS1128 ([.generator/templates/src/app/app-routes.tsx:6](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/app-routes.tsx#L6))
- Syntax error TS1005 ([.generator/templates/src/app/app-routes.tsx:9](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/app-routes.tsx#L9))
- Syntax error TS1128 ([.generator/templates/src/app/app-routes.tsx:9](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/app-routes.tsx#L9))
- Syntax error TS1128 ([.generator/templates/src/app/features/\_\_feature\_\_/\_\_feature\_\_-page.spec.tsx:13](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/features/__feature__/__feature__-page.spec.tsx#L13))
- Syntax error TS1128 ([.generator/templates/src/app/features/\_\_feature\_\_/\_\_feature\_\_-page.spec.tsx:5](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/features/__feature__/__feature__-page.spec.tsx#L5))
- Syntax error TS1005 ([.generator/templates/src/app/features/\_\_feature\_\_/\_\_feature\_\_-page.spec.tsx:9](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/features/__feature__/__feature__-page.spec.tsx#L9))
- and 28 more

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-I18NEXT-001` | [src/app/core/i18n/page-title.spec.tsx:48](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/core/i18n/page-title.spec.tsx#L48) | Cannot verify react-i18next#I18nextProvider i18n |
| 2 | `REACT-I18NEXT-001` | [src/app/testing/render-with-providers.tsx:25](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L25) | Cannot verify react-i18next#I18nextProvider i18n |
| 3 | `REACT-I18NEXT-007` | [.generator/templates/src/app/features/\_\_feature\_\_/\_\_feature\_\_-page.tsx:4](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/features/__feature__/__feature__-page.tsx#L4) | - |
| 4 | `REACT-ROUTER-005` | [src/app/testing/render-with-providers.tsx:30](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L30) | Unresolved argument of react-router#createMemoryRouter |
| 5 | `REACT-ROUTER-008` | [src/app/features/users/users-access-guard.ts:11](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/features/users/users-access-guard.ts#L11) | Unresolved argument of react-router#redirect |
| 6 | `REACT-ROUTER-010` | [src/app/core/i18n/page-title.spec.tsx:49](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/core/i18n/page-title.spec.tsx#L49) | Cannot verify react-router#RouterProvider router |
| 7 | `REACT-ROUTER-010` | [src/app/testing/render-with-providers.tsx:34](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L34) | Cannot verify react-router#RouterProvider router |
| 8 | `REACT-ROUTER-010` | [src/main.tsx:28](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/main.tsx#L28) | Cannot verify react-router#RouterProvider router |
| 9 | `REACT-ROUTER-013` | [src/app/testing/render-with-providers.tsx:30](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L30) | Cannot verify react-router#createMemoryRouter basename, getContext, future, hydrationData, initialEntries, initialIndex, instrumentations, dataStrategy, patchRo |
| 10 | `TLR-001` | [src/app/app-root-route.spec.tsx:13](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/app-root-route.spec.tsx#L13) | Unresolved argument of @testing-library/react#render |
| 11 | `TLR-001` | [src/app/testing/render-with-providers.tsx:34](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L34) | Unresolved argument of @testing-library/react#render |
| 12 | `TLR-005` | [src/app/testing/render-with-providers.tsx:34](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L34) | Cannot verify @testing-library/react#render onUncaughtError |
| 13 | `TLR-007` | [src/app/testing/render-with-providers.tsx:34](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L34) | Cannot verify @testing-library/react#render legacyRoot |
| 14 | `TLR-011` | [.generator/templates/src/app/app.spec.tsx:11](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/app.spec.tsx#L11) | - |
| 15 | `TLR-011` | [.generator/templates/src/app/app.spec.tsx:18](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/.generator/templates/src/app/app.spec.tsx#L18) | - |
| 16 | `TLR-014` | [src/app/testing/render-with-providers.tsx:34](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L34) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 17 | `TQ-QUERY-002` | [src/app/testing/render-with-providers.tsx:24](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/app/testing/render-with-providers.tsx#L24) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 18 | `TQ-QUERY-002` | [src/main.tsx:27](https://github.com/JoanRoucoux/react-starter-web/blob/308ab140fa1b128592a5cbb98f1abfbec0f10daf/src/main.tsx#L27) | Cannot verify @tanstack/react-query#QueryClientProvider client |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 130 | 7 | 4 |
| `react-router` | 8.5.5 | 0 | 8 | 6 | 0 |
| `react` | 19.3.1 | 0 | 13 | 0 | 0 |
| `react-i18next` | 18.0.4 | 0 | 10 | 3 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `vitest` | 5.1.2 | 0 | 7 | 0 | 0 |
| `i18next` | 27.2.16 | 0 | 6 | 0 | 0 |
| `react-hook-form` | 7.94.0 | 0 | 6 | 0 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 3 | 2 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **194** | **18** | **5** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 1 | 0 | 0 |
| [`I18NEXT-009`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L666-L687) | 0 | 1 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 2 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 9 | 1 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 2 | 1 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 3 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 3 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 1 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 2 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 17 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 17 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 3 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 16 | 0 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 20 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 34 | 2 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 17 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint-react/eslint-plugin`, `@eslint/js`, `@hookform/resolvers`, `@playwright/test`, `@rolldown/plugin-babel`, `@sheriff-arch/eslint-plugin-sheriff`, `@sheriff-arch/sheriff-core`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@trivago/prettier-plugin-sort-imports`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `babel-plugin-react-compiler`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `husky`, `i18next-browser-languagedetector`, `i18next-http-backend`, `jsdom`, `lint-staged`, `msw`, `orval`, `prettier`, `prettier-plugin-tailwindcss`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JoanRoucoux/react-starter-web.git
cd react-starter-web
git checkout 308ab140fa1b128592a5cbb98f1abfbec0f10daf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
