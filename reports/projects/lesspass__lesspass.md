# lesspass/lesspass

The scan reported no problems. 16 of the 204 checks stayed open.

| | |
|---|---|
| Project | [lesspass/lesspass](https://github.com/lesspass/lesspass) |
| Commit | [`3aaa959`](https://github.com/lesspass/lesspass/tree/3aaa95999d29c7b642879a5453367faa53114929) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 171 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 204 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 169 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **204** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lesspass__lesspass.csv](lesspass__lesspass.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-I18NEXT-001` | [packages/lesspass-mobile/App.tsx:19](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-mobile/App.tsx#L19) | Cannot verify react-i18next#I18nextProvider i18n |
| 2 | `REACT-I18NEXT-001` | [packages/lesspass-web-component/src/LessPassWebComponent.tsx:23](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/LessPassWebComponent.tsx#L23) | Cannot verify react-i18next#I18nextProvider i18n |
| 3 | `REACT-I18NEXT-001` | [packages/lesspass-web-component/src/LessPassWebComponent.tsx:43](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/LessPassWebComponent.tsx#L43) | Cannot verify react-i18next#I18nextProvider i18n |
| 4 | `REACT-I18NEXT-001` | [packages/lesspass-web-component/src/tests/renders.tsx:36](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/tests/renders.tsx#L36) | Cannot verify react-i18next#I18nextProvider i18n |
| 5 | `RTK-001` | [packages/lesspass-mobile/src/store.js:40](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-mobile/src/store.js#L40) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 6 | `RTK-001` | [packages/lesspass-web-component/src/store.ts:18](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/store.ts#L18) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 7 | `RTK-009` | [packages/lesspass-web-component/src/alerts/alertsSlice.ts:13](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/alerts/alertsSlice.ts#L13) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 8 | `RTK-009` | [packages/lesspass-web-component/src/auth/authSlice.ts:12](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/auth/authSlice.ts#L12) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 9 | `RTK-009` | [packages/lesspass-web-component/src/settings/settingsSlice.ts:28](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/settings/settingsSlice.ts#L28) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 10 | `RTK-015` | [packages/lesspass-mobile/src/store.js:40](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-mobile/src/store.js#L40) | Cannot verify @reduxjs/toolkit#configureStore devTools |
| 11 | `RTK-016` | [packages/lesspass-web-component/src/api.ts:72](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/api.ts#L72) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 12 | `TLR-005` | [packages/lesspass-web-component/src/tests/renders.tsx:44](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/tests/renders.tsx#L44) | Cannot verify @testing-library/react#render onUncaughtError |
| 13 | `TLR-007` | [packages/lesspass-web-component/src/tests/renders.tsx:44](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/tests/renders.tsx#L44) | Cannot verify @testing-library/react#render legacyRoot |
| 14 | `TLR-014` | [packages/lesspass-web-component/src/tests/renders.tsx:44](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/src/tests/renders.tsx#L44) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 15 | `VITE-001` | [packages/lesspass-web-component/vite.config.ts:32](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/vite.config.ts#L32) | Unresolved argument of vite#mergeConfig |
| 16 | `VITE-002` | [packages/lesspass-web-component/vite.config.ts:32](https://github.com/lesspass/lesspass/blob/3aaa95999d29c7b642879a5453367faa53114929/packages/lesspass-web-component/vite.config.ts#L32) | Unresolved argument of vite#mergeConfig |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 37 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 35 | 0 | 0 |
| `react-i18next` | 18.0.1 | 0 | 29 | 4 | 0 |
| `@reduxjs/toolkit` | 2.14.0 | 0 | 17 | 7 | 0 |
| `axios` | 1.21.1 | 0 | 10 | 0 | 10 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 15 | 0 | 3 |
| `@testing-library/react` | 16.3.3 | 0 | 7 | 3 | 2 |
| `vitest` | 5.1.0 | 0 | 7 | 0 | 0 |
| `@testing-library/user-event` | 14.6.10 | 0 | 4 | 0 | 0 |
| `i18next` | 27.1.2 | 0 | 4 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 4 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 2 | 0 |
| `react-router` | 8.5.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **169** | **16** | **19** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 5 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 2 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 3 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 17 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 4 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 28 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 7 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 7 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 7 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 7 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 7 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 2 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 2 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 2 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 3 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 3 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 3 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 3 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 2 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 1 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-010`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 1 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 2 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 2 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 2 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **No matching code.** The rules for `react-router`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 66 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/runtime`, `@eslint/js`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@headlessui/react`, `@heroicons/react`, `@hookform/resolvers`, `@react-native-async-storage/async-storage`, `@react-native-community/cli`, `@react-native-community/cli-platform-android`, `@react-native-community/cli-platform-ios`, `@react-native/babel-preset`, `@react-native/eslint-config`, `@react-native/jest-preset`, `@react-native/metro-config`, `@react-native/typescript-config`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/stack`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/chrome`, `@types/jest`, `@types/lodash`, `@types/node`, `@types/react`, `@types/react-dom`, `async-mutex`, `chrome-webstore-upload-cli`, `clsx`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fuzzysort`, `globals`, `i18next-browser-languagedetector`, `i18next-http-backend`, `i18next-parser`, `jsdom`, `lodash`, `msw`, `prettier`, `prettier-plugin-tailwindcss`, `react-native`, `react-native-biometrics`, `react-native-gesture-handler`, `react-native-keychain`, `react-native-localize`, `react-native-paper`, `react-native-safe-area-context`, `react-native-screens`, `react-native-vector-icons`, `react-redux`, `redux`, `redux-persist`, `typescript`, `typescript-eslint`, `vite-plugin-lib-inject-css`, `vitest-react-native`, `web-ext`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lesspass/lesspass.git
cd lesspass
git checkout 3aaa95999d29c7b642879a5453367faa53114929
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
