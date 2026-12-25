# bugtrackerproject/frontend

The scan reported no problems. 11 of the 140 checks stayed open.

| | |
|---|---|
| Project | [bugtrackerproject/frontend](https://github.com/bugtrackerproject/frontend) |
| Commit | [`216f237`](https://github.com/bugtrackerproject/frontend/tree/216f237fda8305fc49b63ba61937be8d22a589f4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 140 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 74 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 55 | The rule does not concern this place or the installed version |
| **Total** | **140** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bugtrackerproject__frontend.csv](bugtrackerproject__frontend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [src/services/ticketmeta.js:32](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/services/ticketmeta.js#L32) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [src/services/ticketmeta.js:49](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/services/ticketmeta.js#L49) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-009` | [src/services/ticketmeta.js:32](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/services/ticketmeta.js#L32) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 4 | `AXIOS-009` | [src/services/ticketmeta.js:49](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/services/ticketmeta.js#L49) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 5 | `AXIOS-012` | [src/services/ticketmeta.js:32](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/services/ticketmeta.js#L32) | Cannot verify axios#default.get validateStatus |
| 6 | `AXIOS-012` | [src/services/ticketmeta.js:49](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/services/ticketmeta.js#L49) | Cannot verify axios#default.get validateStatus |
| 7 | `RTK-009` | [src/reducers/projectsReducer.js:15](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/reducers/projectsReducer.js#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 8 | `RTK-009` | [src/reducers/rolesReducer.js:11](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/reducers/rolesReducer.js#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 9 | `RTK-009` | [src/reducers/ticketsReducer.js:11](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/reducers/ticketsReducer.js#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 10 | `RTK-009` | [src/reducers/userReducer.js:5](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/reducers/userReducer.js#L5) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 11 | `RTK-009` | [src/reducers/usersReducer.js:11](https://github.com/bugtrackerproject/frontend/blob/216f237fda8305fc49b63ba61937be8d22a589f4/src/reducers/usersReducer.js#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.7.8 | 0 | 40 | 6 | 18 |
| `@reduxjs/toolkit` | 2.4.0 | 0 | 34 | 5 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 36 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `@testing-library/react` | 16.0.1 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.5.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **74** | **11** | **55** |

<details>
<summary>Results by rule (22 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 16 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 2 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 8 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 2 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 3 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 6 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 8 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 14 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 4 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 18 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 6 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 6 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 1 | 5 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 6 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 5 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 5 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x).
- **No matching code.** The rules for `@testing-library/react`, `@testing-library/user-event` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `@mui/material`, `@mui/x-data-grid`, `@testing-library/jest-dom`, `jwt-decode`, `react-redux`, `react-router-dom`, `react-scripts`, `react-swipeable`, `redux-thunk`, `sass`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bugtrackerproject/frontend.git
cd frontend
git checkout 216f237fda8305fc49b63ba61937be8d22a589f4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
