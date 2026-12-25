# Chandneeneem/auth-crud-app

The scan reported no problems. 2 of the 23 checks stayed open.

| | |
|---|---|
| Project | [Chandneeneem/auth-crud-app](https://github.com/Chandneeneem/auth-crud-app) |
| Commit | [`bc049e9`](https://github.com/Chandneeneem/auth-crud-app/tree/bc049e9ae963a842c51b5fbf366ef02823d65eac) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 23 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 19 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **23** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Chandneeneem__auth-crud-app.csv](Chandneeneem__auth-crud-app.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RTK-009` | [src/store/authSlice.ts:69](https://github.com/Chandneeneem/auth-crud-app/blob/bc049e9ae963a842c51b5fbf366ef02823d65eac/src/store/authSlice.ts#L69) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 2 | `RTK-009` | [src/store/todoSlice.ts:18](https://github.com/Chandneeneem/auth-crud-app/blob/bc049e9ae963a842c51b5fbf366ef02823d65eac/src/store/todoSlice.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@reduxjs/toolkit` | 2.12.0 | 0 | 11 | 2 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 0 | 2 |
| `react` | 19.3.0 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **19** | **2** | **2** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 2 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 2 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 2 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 2 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`YUP-001`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L32-L38) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@types/node`, `@types/react`, `@types/react-dom`, `bootstrap`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `formik`, `globals`, `react-redux`, `react-router-dom`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Chandneeneem/auth-crud-app.git
cd auth-crud-app
git checkout bc049e9ae963a842c51b5fbf366ef02823d65eac
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
