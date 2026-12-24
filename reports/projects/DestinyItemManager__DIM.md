# DestinyItemManager/DIM

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [DestinyItemManager/DIM](https://github.com/DestinyItemManager/DIM), "An item manager for Destiny." |
| Commit | [`6d19cdf`](https://github.com/DestinyItemManager/DIM/tree/6d19cdf86972abba25f12e870bad1aea3c973c03) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 861 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 677 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 663 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **677** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DestinyItemManager__DIM.csv](DestinyItemManager__DIM.csv).

## Findings

### 1. Warning: `I18NEXT-008`, 2 places

| | |
|---|---|
| Rule | `I18NEXT-008` ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534)) |
| Severity | Warning |
| Library | `i18next` 27.2.15 |
| Review | Not reviewed |

**Problem.** i18next.changeLanguage() returns a promise that settles once the new language's bundles are loaded.

**Fix.** Await changeLanguage(), or pass the callback as its second argument, before reading translations.

<details>
<summary>All 2 places</summary>

- [src/app/utils/time.test.ts:34](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/utils/time.test.ts#L34)
- [src/app/utils/time.test.ts:69](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/utils/time.test.ts#L69)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `I18NEXT-008` | [src/app/i18n.ts:149](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/i18n.ts#L149) | Unresolved callback argument of i18next#default.changeLanguage |
| 2 | `REACT-002` | [src/app/utils/react.ts:9](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/utils/react.ts#L9) | Unresolved argument of react#cloneElement |
| 3 | `REACT-011` | [src/app/utils/undo-redo-history.ts:80](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/utils/undo-redo-history.ts#L80) | Unresolved argument of react#useReducer |
| 4 | `REACT-013` | [src/app/loadout-analyzer/hooks.tsx:133](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/loadout-analyzer/hooks.tsx#L133) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [src/app/loadout-analyzer/hooks.tsx:155](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/loadout-analyzer/hooks.tsx#L155) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-014` | [src/app/loadout-analyzer/hooks.tsx:133](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/loadout-analyzer/hooks.tsx#L133) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-014` | [src/app/loadout-analyzer/hooks.tsx:155](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/loadout-analyzer/hooks.tsx#L155) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-DOM-003` | [src/app/dim-ui/PressTip.tsx:122](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/dim-ui/PressTip.tsx#L122) | Unresolved argument of react-dom#createPortal |
| 9 | `REACT-DOM-003` | [src/app/dim-ui/destiny-symbols/SymbolsPicker.tsx:160](https://github.com/DestinyItemManager/DIM/blob/6d19cdf86972abba25f12e870bad1aea3c973c03/src/app/dim-ui/destiny-symbols/SymbolsPicker.tsx#L160) | Unresolved argument of react-dom#createPortal |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 637 | 6 | 0 |
| `i18next` | 27.2.15 | 2 | 13 | 1 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 10 | 0 | 3 |
| `react-dom` | 19.3.1 | 0 | 2 | 2 | 0 |
| `react-router` | 8.5.4 | 0 | 1 | 0 | 0 |
| **Total** | | **2** | **663** | **9** | **3** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 0 | 1 | 0 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 2 | 6 | 1 | 0 |
| [`I18NEXT-011`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L338-L367) | 0 | 1 | 0 | 0 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 1 | 0 | 0 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 1 | 0 | 0 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 38 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 15 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 3 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 119 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 105 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 352 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 2 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 2 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 2 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 148 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aaroon/workbox-rspack-plugin`, `@babel/core`, `@babel/plugin-transform-react-constant-elements`, `@babel/plugin-transform-react-inline-elements`, `@babel/plugin-transform-runtime`, `@babel/plugin-transform-typescript`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@babel/register`, `@babel/runtime`, `@beyond-js/md5`, `@bhollis/css-modules-typescript-loader`, `@bhollis/eslint-plugin-css-modules`, `@bundle-stats/plugin-webpack-filter`, `@destinyitemmanager/dim-api-types`, `@eslint-react/eslint-plugin`, `@eslint/compat`, `@eslint/js`, `@floating-ui/dom`, `@fortawesome/fontawesome-free`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/react-fontawesome`, `@jest/globals`, `@playwright/test`, `@react-hook/resize-observer`, `@rspack/cli`, `@rspack/core`, `@rspack/dev-server`, `@rspack/plugin-react-refresh`, `@sentry/browser`, `@sentry/react`, `@sentry/types`, `@svgr/webpack`, `@tanstack/react-virtual`, `@textcomplete/core`, `@textcomplete/textarea`, `@textcomplete/utils`, `@types/dom-chromium-installation-events`, `@types/dom-screen-wake-lock`, `@types/generate-json-webpack-plugin`, `@types/jest`, `@types/node`, `@types/papaparse`, `@types/prop-types`, `@types/react`, `@types/react-dom`, `@types/ua-parser-js`, `@types/use-subscription`, `@types/webpack`, `@types/webpack-env`, `@types/webpack-stats-plugin`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `babel-jest`, `babel-loader`, `babel-plugin-object-to-json-parse`, `babel-plugin-optimize-clsx`, `babel-plugin-polyfill-corejs3`, `browserslist`, `bungie-api-ts`, `caniuse-lite`, `chalk`, `clean-webpack-plugin`, `clsx`, `comlink`, `compression-webpack-plugin`, `content-security-policy-builder`, `core-js`, `css-loader`, `dnd-core`, `downshift`, `es-toolkit`, `eslint`, `eslint-plugin-array-func`, `eslint-plugin-github`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-redux`, `eslint-plugin-regexp`, `eslint-plugin-sonarjs`, `fast-equals`, `fontawesome-subset`, `generate-json-webpack-plugin`, `globals`, `html-loader`, `html-webpack-plugin`, `husky`, `i18next-http-backend`, `i18next-scanner`, `identity-obj-proxy`, `immer`, `jest`, `jest-environment-jsdom`, `jest-fetch-mock`, `jest-junit`, `json-sort-cli`, `lint-staged`, `markdown-loader`, `marked`, `memoize-one`, `mini-svg-data-uri`, `mkcert`, `motion`, `nodemon`, `papaparse`, `prettier`, `prettier-plugin-organize-imports`, `react-aria`, `react-dnd`, `react-dnd-html5-backend`, `react-dnd-multi-backend`, `react-dnd-touch-backend`, `react-dropzone`, `react-redux`, `react-refresh`, `react-textarea-autosize`, `redux`, `redux-thunk`, `reselect`, `sass`, `sass-loader`, `sonda`, `source-map-loader`, `style-loader`, `stylelint`, `stylelint-config-css-modules`, `stylelint-config-standard-scss`, `stylelint-order`, `svgo`, `svgo-loader`, `ts-checker-rspack-plugin`, `ts-jest`, `ts-loader`, `ts-unused-exports`, `typesafe-actions`, `typescript`, `typescript-eslint`, `ua-parser-js`, `use-subscription`, `webpack-stats-plugin`, `workbox-cacheable-response`, `workbox-core`, `workbox-expiration`, `workbox-precaching`, `workbox-routing`, `workbox-strategies`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DestinyItemManager/DIM.git
cd DIM
git checkout 6d19cdf86972abba25f12e870bad1aea3c973c03
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
