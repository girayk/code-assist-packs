# gennadyyonov/hello-okta-spa

The scan reported no problems. 11 of the 119 checks stayed open.

| | |
|---|---|
| Project | [gennadyyonov/hello-okta-spa](https://github.com/gennadyyonov/hello-okta-spa) |
| Commit | [`5e38dc9`](https://github.com/gennadyyonov/hello-okta-spa/tree/5e38dc9b3f62314d76a478914626b83a2ea223fe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 80 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 119 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 93 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **119** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [gennadyyonov__hello-okta-spa.csv](gennadyyonov__hello-okta-spa.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-002` | [src/components/common/AlertMessage.tsx:25](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/components/common/AlertMessage.tsx#L25) | A condition decides whether react#default.cloneElement runs |
| 2 | `REACT-002` | [src/components/common/AlertMessage.tsx:39](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/components/common/AlertMessage.tsx#L39) | A condition decides whether react#cloneElement runs |
| 3 | `REACT-ROUTER-004` | [src/App/LoginCallbackHandler.test.tsx:8](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/App/LoginCallbackHandler.test.tsx#L8) | The surrounding test replaces the checked code |
| 4 | `RTK-001` | [src/App/store.tsx:14](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/App/store.tsx#L14) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 5 | `RTK-009` | [src/features/i18n/i18nSlice.tsx:12](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/features/i18n/i18nSlice.tsx#L12) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 6 | `RTK-009` | [src/features/message/messageSlice.tsx:21](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/features/message/messageSlice.tsx#L21) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 7 | `RTK-009` | [src/features/userInfo/userInfoSlice.tsx:12](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/features/userInfo/userInfoSlice.tsx#L12) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 8 | `TLR-005` | [src/tests/renderWithContext.tsx:24](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/tests/renderWithContext.tsx#L24) | Cannot verify @testing-library/react#render onUncaughtError |
| 9 | `TLR-007` | [src/tests/renderWithContext.tsx:24](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/tests/renderWithContext.tsx#L24) | Cannot verify @testing-library/react#render legacyRoot |
| 10 | `TLR-014` | [src/tests/renderWithContext.tsx:24](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/src/tests/renderWithContext.tsx#L24) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 11 | `VITE-007` | [vite.config.ts:11](https://github.com/gennadyyonov/hello-okta-spa/blob/5e38dc9b3f62314d76a478914626b83a2ea223fe/vite.config.ts#L11) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 36 | 3 | 10 |
| `react` | 19.3.1 | 0 | 28 | 2 | 0 |
| `@reduxjs/toolkit` | 2.17.0 | 0 | 21 | 4 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 4 | 0 | 1 |
| `vite` | 8.4.5 | 0 | 1 | 1 | 1 |
| `vitest` | 5.1.2 | 0 | 2 | 0 | 1 |
| `react-router` | 8.5.5 | 0 | 0 | 1 | 1 |
| `graphql` | 17.1.0 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **93** | **11** | **15** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 16 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-004`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/docs/upgrading/v7.md#L336-L336) | 0 | 0 | 1 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 3 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 3 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 3 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 3 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 4 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 4 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 8 | 0 | 1 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 8 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 8 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 9 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 8 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 0 | 0 | 1 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@emotion/react`, `@emotion/styled`, `@eslint/js`, `@mui/icons-material`, `@mui/lab`, `@mui/material`, `@okta/okta-auth-js`, `@okta/okta-react`, `@testing-library/jest-dom`, `@types/css-mediaquery`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-router-dom`, `@vitejs/plugin-react-swc`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `browserslist-to-esbuild`, `css-mediaquery`, `eslint`, `eslint-plugin-only-warn`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-simple-import-sort`, `globals`, `happy-dom`, `https-proxy-agent`, `js-cookie`, `msw`, `prettier`, `react-redux`, `typescript`, `typescript-eslint`, `vite-plugin-eslint`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/gennadyyonov/hello-okta-spa.git
cd hello-okta-spa
git checkout 5e38dc9b3f62314d76a478914626b83a2ea223fe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
