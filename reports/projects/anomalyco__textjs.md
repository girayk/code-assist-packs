# anomalyco/textjs

The scan reported no problems. 58 of the 809 checks stayed open.

| | |
|---|---|
| Project | [anomalyco/textjs](https://github.com/anomalyco/textjs) |
| Commit | [`5c967da`](https://github.com/anomalyco/textjs/tree/5c967da4962c181d169c3ae0c1d6be110c84a560) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 971 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 809 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 733 | The code follows the rule |
| Open | 58 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **809** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [anomalyco__textjs.csv](anomalyco__textjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 49 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **58** | |

<details>
<summary>All 58 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [apps/web/src/pages/home/Kit.tsx:43](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/pages/home/Kit.tsx#L43) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [packages/app/src/client.tsx:114](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/client.tsx#L114) | A condition decides whether react#createElement runs |
| 3 | `REACT-005` | [apps/terminal-shop/lib/store.ts:885](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/terminal-shop/lib/store.ts#L885) | Unresolved argument of react#useContext |
| 4 | `REACT-005` | [packages/app/src/server/server-components.ts:204](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/server/server-components.ts#L204) | A condition decides whether react#useContext runs |
| 5 | `REACT-005` | [packages/app/src/server/server-components.ts:205](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/server/server-components.ts#L205) | A condition decides whether react#useContext runs |
| 6 | `REACT-006` | [packages/app/src/server/server-components.ts:207](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/server/server-components.ts#L207) | A condition decides whether react#use runs |
| 7 | `REACT-007` | [packages/app/src/router.tsx:71](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/router.tsx#L71) | A condition decides whether react#lazy runs |
| 8 | `REACT-013` | [apps/opencode-console/lib/store.ts:1311](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/opencode-console/lib/store.ts#L1311) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-013` | [apps/terminal-shop/lib/store.ts:890](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/terminal-shop/lib/store.ts#L890) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [apps/web/src/console-companion/useSite.ts:6](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/console-companion/useSite.ts#L6) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-013` | [apps/web/src/learn/captions.ts:107](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/learn/captions.ts#L107) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-013` | [apps/web/src/learn/progress.ts:128](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/learn/progress.ts#L128) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-013` | [apps/web/src/merch/cart.ts:61](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/merch/cart.ts#L61) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-013` | [packages/app/src/devtools.tsx:54](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/devtools.tsx#L54) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-013` | [packages/app/src/router.tsx:401](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/router.tsx#L401) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-013` | [packages/app/src/router.tsx:408](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/router.tsx#L408) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-013` | [packages/app/src/router.tsx:420](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/router.tsx#L420) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-013` | [packages/devtools-extension/src/panel/App.tsx:9](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/devtools-extension/src/panel/App.tsx#L9) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-013` | [packages/react/src/components/FocusHint.tsx:30](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/FocusHint.tsx#L30) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-013` | [packages/react/src/components/FocusHint.tsx:31](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/FocusHint.tsx#L31) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-013` | [packages/react/src/components/Spinner.tsx:73](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/Spinner.tsx#L73) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-013` | [packages/react/src/components/Toast.tsx:164](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/Toast.tsx#L164) | Unresolved argument of react#useSyncExternalStore |
| 23 | `REACT-013` | [packages/react/src/components/field.tsx:76](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/field.tsx#L76) | Unresolved argument of react#useSyncExternalStore |
| 24 | `REACT-013` | [packages/react/src/dom/ViewportControl.tsx:67](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/dom/ViewportControl.tsx#L67) | Unresolved argument of react#useSyncExternalStore |
| 25 | `REACT-013` | [packages/react/src/focus.ts:224](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/focus.ts#L224) | Unresolved argument of react#useSyncExternalStore |
| 26 | `REACT-013` | [packages/react/src/focus.ts:245](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/focus.ts#L245) | Unresolved argument of react#useSyncExternalStore |
| 27 | `REACT-013` | [packages/react/src/hooks.ts:38](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/hooks.ts#L38) | Unresolved argument of react#useSyncExternalStore |
| 28 | `REACT-013` | [packages/react/src/hooks.ts:57](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/hooks.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 29 | `REACT-013` | [packages/react/src/hooks.ts:73](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/hooks.ts#L73) | Unresolved argument of react#useSyncExternalStore |
| 30 | `REACT-013` | [packages/react/src/hooks/environment.ts:160](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/hooks/environment.ts#L160) | Unresolved argument of react#useSyncExternalStore |
| 31 | `REACT-013` | [packages/react/src/keymap.ts:132](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/keymap.ts#L132) | Unresolved argument of react#useSyncExternalStore |
| 32 | `REACT-013` | [packages/react/src/keymap.ts:134](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/keymap.ts#L134) | Unresolved argument of react#useSyncExternalStore |
| 33 | `REACT-013` | [packages/react/src/root.tsx:113](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/root.tsx#L113) | Unresolved argument of react#useSyncExternalStore |
| 34 | `REACT-014` | [apps/web/src/console-companion/useSite.ts:6](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/console-companion/useSite.ts#L6) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-014` | [apps/web/src/learn/captions.ts:107](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/learn/captions.ts#L107) | Unresolved argument of react#useSyncExternalStore |
| 36 | `REACT-014` | [apps/web/src/learn/progress.ts:128](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/learn/progress.ts#L128) | Unresolved argument of react#useSyncExternalStore |
| 37 | `REACT-014` | [apps/web/src/merch/cart.ts:61](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/merch/cart.ts#L61) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-014` | [packages/app/src/devtools.tsx:54](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/devtools.tsx#L54) | Unresolved argument of react#useSyncExternalStore |
| 39 | `REACT-014` | [packages/app/src/router.tsx:401](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/router.tsx#L401) | Unresolved argument of react#useSyncExternalStore |
| 40 | `REACT-014` | [packages/app/src/router.tsx:408](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/router.tsx#L408) | Unresolved argument of react#useSyncExternalStore |
| 41 | `REACT-014` | [packages/app/src/router.tsx:420](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/router.tsx#L420) | Unresolved argument of react#useSyncExternalStore |
| 42 | `REACT-014` | [packages/devtools-extension/src/panel/App.tsx:9](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/devtools-extension/src/panel/App.tsx#L9) | Unresolved argument of react#useSyncExternalStore |
| 43 | `REACT-014` | [packages/react/src/components/FocusHint.tsx:30](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/FocusHint.tsx#L30) | Unresolved argument of react#useSyncExternalStore |
| 44 | `REACT-014` | [packages/react/src/components/FocusHint.tsx:31](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/FocusHint.tsx#L31) | Unresolved argument of react#useSyncExternalStore |
| 45 | `REACT-014` | [packages/react/src/components/Spinner.tsx:73](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/Spinner.tsx#L73) | Unresolved argument of react#useSyncExternalStore |
| 46 | `REACT-014` | [packages/react/src/components/Toast.tsx:164](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/Toast.tsx#L164) | Unresolved argument of react#useSyncExternalStore |
| 47 | `REACT-014` | [packages/react/src/components/field.tsx:76](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/components/field.tsx#L76) | Unresolved argument of react#useSyncExternalStore |
| 48 | `REACT-014` | [packages/react/src/focus.ts:224](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/focus.ts#L224) | Unresolved argument of react#useSyncExternalStore |
| 49 | `REACT-014` | [packages/react/src/focus.ts:245](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/focus.ts#L245) | Unresolved argument of react#useSyncExternalStore |
| 50 | `REACT-014` | [packages/react/src/hooks.ts:38](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/hooks.ts#L38) | Unresolved argument of react#useSyncExternalStore |
| 51 | `REACT-014` | [packages/react/src/hooks.ts:57](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/hooks.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 52 | `REACT-014` | [packages/react/src/hooks.ts:73](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/hooks.ts#L73) | Unresolved argument of react#useSyncExternalStore |
| 53 | `REACT-014` | [packages/react/src/hooks/environment.ts:160](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/hooks/environment.ts#L160) | Unresolved argument of react#useSyncExternalStore |
| 54 | `REACT-014` | [packages/react/src/keymap.ts:132](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/keymap.ts#L132) | Unresolved argument of react#useSyncExternalStore |
| 55 | `REACT-014` | [packages/react/src/root.tsx:113](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/react/src/root.tsx#L113) | Unresolved argument of react#useSyncExternalStore |
| 56 | `REACT-DOM-001` | [apps/web/src/main.tsx:170](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/main.tsx#L170) | A condition decides whether react-dom/client#createRoot runs |
| 57 | `REACT-DOM-001` | [packages/app/src/client.tsx:113](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/packages/app/src/client.tsx#L113) | A condition decides whether react-dom/client#createRoot runs |
| 58 | `REACT-DOM-002` | [apps/web/src/main.tsx:167](https://github.com/anomalyco/textjs/blob/5c967da4962c181d169c3ae0c1d6be110c84a560/apps/web/src/main.tsx#L167) | A condition decides whether react-dom/client#hydrateRoot runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 673 | 55 | 0 |
| `zod` | 4.6.7 | 0 | 55 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `react-dom` | 19.3.1 | 0 | 5 | 3 | 0 |
| `vite` | 6.4.5 | 0 | 0 | 0 | 6 |
| **Total** | | **0** | **733** | **58** | **18** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 22 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 28 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 20 | 3 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 26 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 9 | 22 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 185 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 85 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 313 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 2 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 3 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 3 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 44 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 6.4.5 (rules cover 8.x).
- **Version not found.** The lock file does not show a usable version of `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-reconciler`, `@types/vscode`, `@typescript-eslint/parser`, `@typescript-eslint/rule-tester`, `@typescript-eslint/utils`, `@vscode/test-electron`, `@vscode/vsce`, `eslint`, `fuzzysort`, `geist`, `opentype.js`, `playwright-core`, `react-18`, `react-dom-18`, `react-reconciler`, `scheduler`, `typescript`, `yoga-layout`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/anomalyco/textjs.git
cd textjs
git checkout 5c967da4962c181d169c3ae0c1d6be110c84a560
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
