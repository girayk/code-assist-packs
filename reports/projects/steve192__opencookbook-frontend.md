# steve192/opencookbook-frontend

The scan reported no problems. 13 of the 700 checks stayed open.

| | |
|---|---|
| Project | [steve192/opencookbook-frontend](https://github.com/steve192/opencookbook-frontend) |
| Commit | [`3998127`](https://github.com/steve192/opencookbook-frontend/tree/399812794590434a9f30b8d7d3d30a3ef87db142) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 578 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 700 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 672 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **700** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [steve192__opencookbook-frontend.csv](steve192__opencookbook-frontend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RTK-001` | [src/offline/listeners.test.ts:19](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/offline/listeners.test.ts#L19) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 2 | `RTK-001` | [src/offline/sync.test.ts:55](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/offline/sync.test.ts#L55) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 3 | `RTK-001` | [src/redux/serverApiLevelListeners.test.ts:15](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/redux/serverApiLevelListeners.test.ts#L15) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 4 | `RTK-001` | [src/redux/store.ts:51](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/redux/store.ts#L51) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 5 | `RTK-009` | [src/offline/connectivitySlice.ts:15](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/offline/connectivitySlice.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 6 | `RTK-009` | [src/redux/features/authSlice.ts:11](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/redux/features/authSlice.ts#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 7 | `RTK-009` | [src/redux/features/serverApiLevelSlice.ts:15](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/redux/features/serverApiLevelSlice.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 8 | `RTK-009` | [src/redux/features/settingsSlice.ts:22](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/redux/features/settingsSlice.ts#L22) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 9 | `RTK-009` | [src/redux/features/shoppingSlice.ts:24](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/redux/features/shoppingSlice.ts#L24) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 10 | `RTK-009` | [src/redux/features/timersSlice.ts:18](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/redux/features/timersSlice.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 11 | `RTK-009` | [src/redux/features/toolsSlice.ts:20](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/redux/features/toolsSlice.ts#L20) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 12 | `RTK-016` | [src/api/api.ts:15](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/api/api.ts#L15) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 13 | `VITEST-002` | [src/helper/useLayoutWidth.test.ts:9](https://github.com/steve192/opencookbook-frontend/blob/399812794590434a9f30b8d7d3d30a3ef87db142/src/helper/useLayoutWidth.test.ts#L9) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 341 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 176 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 64 | 1 | 0 |
| `@reduxjs/toolkit` | 2.16.0 | 0 | 43 | 12 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 33 | 0 | 11 |
| `axios` | 1.22.0 | 0 | 12 | 0 | 4 |
| `astro` | 7.5.2 | 0 | 2 | 0 | 0 |
| `i18next` | 27.2.13 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **672** | **13** | **15** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 5 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 90 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 48 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 186 | 0 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 2 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 174 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 4 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 5 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 5 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 7 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 7 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 7 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 7 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 5 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 5 | 0 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 1 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 11 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 11 | 0 | 0 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 11 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 11 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 18 | 1 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 34 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 78 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/sitemap`, `@babel/core`, `@eva-design/eva`, `@expo/metro-runtime`, `@expo/ngrok`, `@expo/vector-icons`, `@fontsource-variable/inter`, `@iconify-json/fluent-emoji-flat`, `@react-native-async-storage/async-storage`, `@react-native-community/netinfo`, `@react-native-community/slider`, `@react-navigation/bottom-tabs`, `@react-navigation/elements`, `@react-navigation/native`, `@react-navigation/native-stack`, `@tailwindcss/vite`, `@testing-library/dom`, `@types/react`, `@types/react-dom`, `@types/xdate`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `babel-preset-expo`, `buffer`, `eslint`, `eslint-config-google`, `eslint-plugin-react`, `expo`, `expo-application`, `expo-auth-session`, `expo-constants`, `expo-crypto`, `expo-dev-client`, `expo-file-system`, `expo-font`, `expo-image-manipulator`, `expo-image-picker`, `expo-keep-awake`, `expo-linear-gradient`, `expo-linking`, `expo-localization`, `expo-notifications`, `expo-print`, `expo-secure-store`, `expo-sharing`, `expo-splash-screen`, `expo-sqlite`, `expo-status-bar`, `expo-updates`, `expo-web-browser`, `fuzzy`, `happy-dom`, `idb-keyval`, `react-icons`, `react-native`, `react-native-alarm-scheduler`, `react-native-gesture-handler`, `react-native-keyboard-controller`, `react-native-pager-view`, `react-native-paper`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-web`, `react-native-webview`, `react-native-worklets`, `react-redux`, `react-spacer`, `recyclerlistview`, `redux-persist`, `sharp`, `swiper`, `typescript`, `workbox-cli`, `workbox-window`, `xdate`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/steve192/opencookbook-frontend.git
cd opencookbook-frontend
git checkout 399812794590434a9f30b8d7d3d30a3ef87db142
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
