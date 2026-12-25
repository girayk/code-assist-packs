# AgricultureOperations/dashboard

The scan reported no problems. 9 of the 280 checks stayed open.

| | |
|---|---|
| Project | [AgricultureOperations/dashboard](https://github.com/AgricultureOperations/dashboard) |
| Commit | [`8314180`](https://github.com/AgricultureOperations/dashboard/tree/8314180ed62f88270f951e5cb010146245a0f58d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 252 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 280 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 119 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 152 | The rule does not concern this place or the installed version |
| **Total** | **280** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AgricultureOperations__dashboard.csv](AgricultureOperations__dashboard.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `RTK-009` | [src/features/assistant/states/assistant.slice.ts:194](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/features/assistant/states/assistant.slice.ts#L194) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 2 | `RTK-009` | [src/features/auth/states/auth.slice.ts:73](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/features/auth/states/auth.slice.ts#L73) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 3 | `RTK-009` | [src/features/orders/states/order-settings.slice.ts:38](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/features/orders/states/order-settings.slice.ts#L38) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 4 | `RTK-009` | [src/features/orders/states/order.slice.ts:219](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/features/orders/states/order.slice.ts#L219) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 5 | `RTK-009` | [src/features/products/states/product.slice.ts:79](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/features/products/states/product.slice.ts#L79) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 6 | `RTK-009` | [src/features/roles/states/role.slice.ts:91](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/features/roles/states/role.slice.ts#L91) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 7 | `RTK-009` | [src/features/users/states/user.slice.ts:122](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/features/users/states/user.slice.ts#L122) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 8 | `RTK-009` | [src/shared/states/toast.slice.ts:18](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/shared/states/toast.slice.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 9 | `YUP-002` | [src/features/orders/validations/order.validation.ts:32](https://github.com/AgricultureOperations/dashboard/blob/8314180ed62f88270f951e5cb010146245a0f58d/src/features/orders/validations/order.validation.ts#L32) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@reduxjs/toolkit` | 2.11.2 | 0 | 115 | 8 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 80 |
| `vitest` | 0.34.6 | 0 | 0 | 0 | 29 |
| `yup` | 1.7.1 | 0 | 2 | 1 | 22 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 8 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 6 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `axios` | 1.13.5 | 0 | 2 | 0 | 1 |
| `vite` | 4.5.14 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **119** | **9** | **152** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 25 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 8 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 47 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-010`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/test-utils/ReactTestUtils.js#L10-L23) | 0 | 0 | 0 | 6 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 3 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 3 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 3 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 8 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 8 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 8 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 8 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 38 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 38 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 3 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 3 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 3 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 23 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 6 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 1 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 11 |
| [`YUP-004`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Condition.ts#L30-L34) | 0 | 2 | 0 | 0 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 11 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vite` 4.5.14 (rules cover 8.x), `vitest` 0.34.6 (rules cover 5.x).
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource/poppins`, `@playwright/test`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `jsdom`, `react-icons`, `react-markdown`, `react-redux`, `react-router-dom`, `remark-gfm`, `sass`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AgricultureOperations/dashboard.git
cd dashboard
git checkout 8314180ed62f88270f951e5cb010146245a0f58d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
