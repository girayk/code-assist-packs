# GastonAvogadro/desarrollo-de-apps-61300

The scan reported no problems. 2 of the 44 checks stayed open.

| | |
|---|---|
| Project | [GastonAvogadro/desarrollo-de-apps-61300](https://github.com/GastonAvogadro/desarrollo-de-apps-61300) |
| Commit | [`4e460d4`](https://github.com/GastonAvogadro/desarrollo-de-apps-61300/tree/4e460d4882050aa39c096d897c74d401972b808d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 47 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 44 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 24 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **44** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GastonAvogadro__desarrollo-de-apps-61300.csv](GastonAvogadro__desarrollo-de-apps-61300.csv).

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
| 1 | `RTK-016` | [src/services/authService.js:4](https://github.com/GastonAvogadro/desarrollo-de-apps-61300/blob/4e460d4882050aa39c096d897c74d401972b808d/src/services/authService.js#L4) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 2 | `RTK-016` | [src/services/shopService.js:4](https://github.com/GastonAvogadro/desarrollo-de-apps-61300/blob/4e460d4882050aa39c096d897c74d401972b808d/src/services/shopService.js#L4) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@reduxjs/toolkit` | 2.2.1 | 0 | 23 | 2 | 0 |
| `react` | 18.2.0 | 0 | 0 | 0 | 18 |
| `yup` | 1.3.3 | 0 | 1 | 0 | 0 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **24** | **2** | **18** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 9 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 9 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 4 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 4 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 4 | 0 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 4 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 2 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 2 | 0 |
| [`YUP-001`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L32-L38) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x).
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@expo/webpack-config`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/stack`, `expo`, `expo-file-system`, `expo-font`, `expo-image-picker`, `expo-location`, `expo-sqlite`, `expo-status-bar`, `react-native`, `react-native-safe-area-context`, `react-native-screens`, `react-native-web`, `react-redux`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GastonAvogadro/desarrollo-de-apps-61300.git
cd desarrollo-de-apps-61300
git checkout 4e460d4882050aa39c096d897c74d401972b808d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
