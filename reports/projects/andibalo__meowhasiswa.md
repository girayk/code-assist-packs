# andibalo/meowhasiswa

The scan reported no problems. 14 of the 215 checks stayed open.

| | |
|---|---|
| Project | [andibalo/meowhasiswa](https://github.com/andibalo/meowhasiswa) |
| Commit | [`b498b48`](https://github.com/andibalo/meowhasiswa/tree/b498b48af1f9e14a7727385edbd25ee29767741c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 104 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 215 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 148 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 53 | The rule does not concern this place or the installed version |
| **Total** | **215** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [andibalo__meowhasiswa.csv](andibalo__meowhasiswa.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RHF-010` | [app/(protected)/university/edit-rate-university.tsx:624](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/app/%28protected%29/university/edit-rate-university.tsx#L624) | Cannot verify react-hook-form#Controller name |
| 2 | `RHF-010` | [app/(protected)/university/edit-rate-university.tsx:652](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/app/%28protected%29/university/edit-rate-university.tsx#L652) | Cannot verify react-hook-form#Controller name |
| 3 | `RHF-010` | [app/(protected)/university/rate-university.tsx:587](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/app/%28protected%29/university/rate-university.tsx#L587) | Cannot verify react-hook-form#Controller name |
| 4 | `RHF-010` | [app/(protected)/university/rate-university.tsx:615](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/app/%28protected%29/university/rate-university.tsx#L615) | Cannot verify react-hook-form#Controller name |
| 5 | `RTK-009` | [redux/slice/auth.ts:50](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/redux/slice/auth.ts#L50) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 6 | `RTK-016` | [redux/api/auth.ts:6](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/redux/api/auth.ts#L6) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 7 | `RTK-016` | [redux/api/subthread.ts:7](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/redux/api/subthread.ts#L7) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 8 | `RTK-016` | [redux/api/thread.ts:6](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/redux/api/thread.ts#L6) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 9 | `RTK-016` | [redux/api/university.ts:8](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/redux/api/university.ts#L8) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 10 | `RTK-016` | [redux/api/user.ts:6](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/redux/api/user.ts#L6) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 11 | `YUP-002` | [app/(protected)/university/edit-rate-university.tsx:65](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/app/%28protected%29/university/edit-rate-university.tsx#L65) | Unresolved argument of yup#array |
| 12 | `YUP-002` | [app/(protected)/university/edit-rate-university.tsx:74](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/app/%28protected%29/university/edit-rate-university.tsx#L74) | Unresolved argument of yup#array |
| 13 | `YUP-002` | [app/(protected)/university/rate-university.tsx:64](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/app/%28protected%29/university/rate-university.tsx#L64) | Unresolved argument of yup#array |
| 14 | `YUP-002` | [app/(protected)/university/rate-university.tsx:73](https://github.com/andibalo/meowhasiswa/blob/b498b48af1f9e14a7727385edbd25ee29767741c/app/%28protected%29/university/rate-university.tsx#L73) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react-hook-form` | 7.53.2 | 0 | 122 | 4 | 0 |
| `react` | 18.2.0 | 0 | 0 | 0 | 44 |
| `@reduxjs/toolkit` | 2.3.0 | 0 | 17 | 6 | 0 |
| `yup` | 1.4.0 | 0 | 0 | 4 | 8 |
| `axios` | 1.7.7 | 0 | 9 | 0 | 1 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **148** | **14** | **53** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 7 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 13 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 2 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 28 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 38 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 10 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 10 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 10 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 10 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 10 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 34 | 4 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 1 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 1 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 1 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 1 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 2 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 2 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 5 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 5 | 0 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 4 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 4 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x).
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 60 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@expo/metro-config`, `@expo/metro-runtime`, `@expo/vector-icons`, `@gorhom/bottom-sheet`, `@hookform/resolvers`, `@react-native-async-storage/async-storage`, `@react-native-picker/picker`, `@react-navigation/native`, `@tamagui/babel-plugin`, `@tamagui/config`, `@tamagui/lucide-icons`, `@tamagui/metro-plugin`, `@tamagui/toast`, `@types/add`, `@types/react`, `@types/react-native`, `@types/react-native-get-random-values`, `@types/react-native-modal-dropdown`, `add`, `babel-preset-expo`, `burnt`, `dayjs`, `expo`, `expo-constants`, `expo-device`, `expo-font`, `expo-image-picker`, `expo-linking`, `expo-local-authentication`, `expo-notifications`, `expo-secure-store`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-task-manager`, `expo-web-browser`, `firebase`, `react-native`, `react-native-element-dropdown`, `react-native-gesture-handler`, `react-native-get-random-values`, `react-native-gifted-chat`, `react-native-markdown-display`, `react-native-modal-dropdown`, `react-native-otp-entry`, `react-native-pager-view`, `react-native-ratings`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-tab-view`, `react-native-web`, `react-redux`, `reanimated-color-picker`, `redux-devtools-expo-dev-plugin`, `tamagui`, `typescript`, `yarn`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/andibalo/meowhasiswa.git
cd meowhasiswa
git checkout b498b48af1f9e14a7727385edbd25ee29767741c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
