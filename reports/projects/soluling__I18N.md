# soluling/I18N

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [soluling/I18N](https://github.com/soluling/I18N) |
| Commit | [`19283a2`](https://github.com/soluling/I18N/tree/19283a2007c72599c3fa68d9e67bc7a269b41f23) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 453 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 119 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 47 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 45 | The rule does not concern this place or the installed version |
| **Total** | **119** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [soluling__I18N.csv](soluling__I18N.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [Samples/Angular/Sport/src/app/sports/sports.service.ts:4](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/Angular/Sport/src/app/sports/sports.service.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 10 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 9 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **26** | |

The scan also recorded these project-wide gaps:

- No verified release binding for react (missing lock evidence for react)
- No verified release binding for react-dom (missing lock evidence for react-dom)
- No verified release binding for @testing-library/react (missing lock evidence for @testing-library/react)
- No verified release binding for @testing-library/user-event (missing lock evidence for @testing-library/user-event)
- No verified release binding for vue (missing lock evidence for vue)
- Cannot resolve configuration ([Samples/NextJs/Driving/next-intl-ota/next.config.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/next.config.ts#L1))
- No verified release binding for i18next (missing lock evidence for i18next)
- No verified release binding for react-i18next (missing lock evidence for react-i18next)
- No verified release binding for axios (missing lock evidence for axios)

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/actions.ts:9](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/actions.ts#L9) | - |
| 2 | `NEXT-ACTION-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/actions.ts:14](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/actions.ts#L14) | - |
| 3 | `NEXT-APP-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx#L1) | - |
| 4 | `NEXT-CONFIG-001` | [Samples/NextJs/Driving/next-intl-ota/next.config.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 5 | `NEXT-CONFIG-002` | [Samples/NextJs/Driving/next-intl-ota/next.config.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/next.config.ts#L1) | Unresolved configuration field distDir |
| 6 | `NEXT-CONFIG-003` | [Samples/NextJs/Driving/next-intl-ota/next.config.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/next.config.ts#L1) | Unresolved configuration field basePath |
| 7 | `NEXT-EXPORT-001` | [Samples/NextJs/Driving/next-intl-ota/next.config.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/next.config.ts#L1) | Unresolved configuration combination |
| 8 | `NEXT-FETCH-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx#L1) | - |
| 9 | `NEXT-FETCH-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-GROUP-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx#L1) | - |
| 11 | `NEXT-LAYOUT-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx#L1) | - |
| 12 | `NEXT-LOCALE-001` | [Samples/NextJs/Driving/next-intl-ota/next.config.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/next.config.ts#L1) | Unresolved configuration combination |
| 13 | `NEXT-META-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx#L1) | - |
| 14 | `NEXT-META-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx#L1) | - |
| 15 | `NEXT-RSC-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx#L1) | - |
| 16 | `NEXT-RSC-001` | [Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-RSC-001` | [Samples/NextJs/Driving/next-intl-ota/src/ota.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/ota.ts#L1) | - |
| 18 | `NEXT-RUNTIME-002` | [Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 19 | `NEXT-RUNTIME-002` | [Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/src/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 20 | `NEXT-TARGET-001` | [Samples/NextJs/Driving/next-intl-ota/next.config.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/next.config.ts#L1) | Unresolved configuration field target |
| 21 | `NEXT-WORKSPACE-001` | [Samples/NextJs/Driving/next-intl-ota/next.config.ts:1](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/NextJs/Driving/next-intl-ota/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 22 | `VUE-005` | [Samples/Vue/Driving/original/src/main.js:5](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/Vue/Driving/original/src/main.js#L5) | Unresolved argument of vue#createApp |
| 23 | `VUE-005` | [Samples/Vue/Driving/vue-i18n-ota/src/main.js:15](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/Vue/Driving/vue-i18n-ota/src/main.js#L15) | Unresolved argument of vue#createApp |
| 24 | `VUE-005` | [Samples/Vue/Driving/vue-i18n/src/main.js:6](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/Vue/Driving/vue-i18n/src/main.js#L6) | Unresolved argument of vue#createApp |
| 25 | `VUE-007` | [Samples/Vue/Driving/vue-i18n-ota/src/main.js:15](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/Vue/Driving/vue-i18n-ota/src/main.js#L15) | Unresolved argument of vue#createApp |
| 26 | `VUE-007` | [Samples/Vue/Driving/vue-i18n/src/main.js:6](https://github.com/soluling/I18N/blob/19283a2007c72599c3fa68d9e67bc7a269b41f23/Samples/Vue/Driving/vue-i18n/src/main.js#L6) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 1 | 21 | 32 |
| `@vitejs/plugin-react` | 6.1.2, 6.3.0 | 0 | 20 | 0 | 4 |
| `react` | 17.0.2, 19.3.1 | 0 | 13 | 0 | 0 |
| `vue` | 3.5.46 | 0 | 7 | 5 | 0 |
| `@reduxjs/toolkit` | 1.7.2 | 0 | 0 | 0 | 7 |
| `react-dom` | 17.0.2, 19.3.1 | 0 | 4 | 0 | 2 |
| `i18next` | 27.2.10 | 0 | 1 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 1 | 0 | 0 |
| `rxjs` | 6.5.4, 7.8.2 | 1 | 0 | 0 | 0 |
| `@testing-library/react` | 9.5.0 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 7.2.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5, 8.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **47** | **26** | **45** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 2 | 12 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 1 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 14 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 2 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 3 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 2 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 1 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 0 | 1 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 0 | 0 | 1 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 0 | 0 | 1 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 0 | 0 | 1 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 0 | 0 | 1 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 0 | 0 | 1 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 0 | 1 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 4 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 3 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 3 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 3 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 2 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@reduxjs/toolkit` 1.7.2 (rules cover 2.x), `@testing-library/react` 9.5.0 (rules cover 16.x), `@testing-library/user-event` 7.2.1 (rules cover 14.x), `react` 17.0.2 (rules cover 19.x), `react-dom` 17.0.2 (rules cover 19.x), `rxjs` 6.5.4 (rules cover 7.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@testing-library/react`, `@testing-library/user-event`, `axios`, `i18next`, `react`, `react-dom`, `react-i18next`, `vue`, so their rules did not run.
- **Compiled files.** 17 bundled or binary files were left out.
- **No rule pack.** 72 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular/animations`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/language-service`, `@angular/localize`, `@angular/material`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@babel/cli`, `@babel/core`, `@formatjs/cli`, `@happy-dom/global-registrator`, `@kazupon/vue-i18n-loader`, `@lingui/cli`, `@lingui/macro`, `@lingui/react`, `@testing-library/jest-dom`, `@types/jasmine`, `@types/jasminewd2`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-redux`, `@vitejs/plugin-vue`, `@vue/cli-plugin-babel`, `@vue/cli-plugin-eslint`, `@vue/cli-service`, `babel-core`, `babel-eslint`, `babel-plugin-react-intl`, `bootstrap`, `bootstrap-vue`, `codelyzer`, `core-js`, `eslint`, `eslint-plugin-vue`, `i18next-browser-languagedetector`, `istanbul-lib-instrument`, `jasmine-core`, `jasmine-spec-reporter`, `karma`, `karma-chrome-launcher`, `karma-coverage`, `karma-coverage-istanbul-reporter`, `karma-jasmine`, `karma-jasmine-html-reporter`, `next-intl`, `ng-packagr`, `protractor`, `react-bootstrap`, `react-intl`, `react-redux`, `react-scripts`, `ts-node`, `tslib`, `tslint`, `typescript`, `vue-axios`, `vue-cli-plugin-i18n`, `vue-i18n`, `vue-intl`, `vue-template-compiler`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/soluling/I18N.git
cd I18N
git checkout 19283a2007c72599c3fa68d9e67bc7a269b41f23
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
