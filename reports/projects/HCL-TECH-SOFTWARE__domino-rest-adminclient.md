# HCL-TECH-SOFTWARE/domino-rest-adminclient

The scan reported no problems. 14 of the 534 checks stayed open.

| | |
|---|---|
| Project | [HCL-TECH-SOFTWARE/domino-rest-adminclient](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient) |
| Commit | [`531e521`](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/tree/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 407 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 534 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 492 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 28 | The rule does not concern this place or the installed version |
| **Total** | **534** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HCL-TECH-SOFTWARE__domino-rest-adminclient.csv](HCL-TECH-SOFTWARE__domino-rest-adminclient.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `RTK-001` | [src/store/store.ts:31](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/store.ts#L31) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 2 | `RTK-009` | [src/store/access/reducer.ts:14](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/access/reducer.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 3 | `RTK-009` | [src/store/accessMode/reducer.ts:26](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/accessMode/reducer.ts#L26) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 4 | `RTK-009` | [src/store/account/reducer.ts:31](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/account/reducer.ts#L31) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 5 | `RTK-009` | [src/store/alerts/reducer.ts:15](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/alerts/reducer.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 6 | `RTK-009` | [src/store/applications/reducer.ts:23](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/applications/reducer.ts#L23) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 7 | `RTK-009` | [src/store/consents/reducer.ts:19](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/consents/reducer.ts#L19) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 8 | `RTK-009` | [src/store/databases/reducer.ts:100](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/databases/reducer.ts#L100) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 9 | `RTK-009` | [src/store/dialog/reducer.ts:18](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/dialog/reducer.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 10 | `RTK-009` | [src/store/drawer/reducer.ts:18](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/drawer/reducer.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 11 | `RTK-009` | [src/store/loading/reducer.ts:22](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/loading/reducer.ts#L22) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 12 | `RTK-009` | [src/store/navigationGuard/reducer.ts:12](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/navigationGuard/reducer.ts#L12) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 13 | `RTK-009` | [src/store/styles/reducer.ts:19](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/src/store/styles/reducer.ts#L19) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 14 | `VITEST-002` | [test/components/keep-elements/keep-app-icon.test.ts:99](https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient/blob/531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd/test/components/keep-elements/keep-app-icon.test.ts#L99) | Unresolved argument of vitest#beforeEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.0 | 0 | 451 | 1 | 0 |
| `@reduxjs/toolkit` | 2.14.0 | 0 | 40 | 13 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 28 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **492** | **14** | **28** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 12 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 12 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 12 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 12 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 61 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 302 | 1 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 14 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 59 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 14 | 0 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 14 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 14 |

</details>

## Not covered

- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@awesome.me/webawesome`, `@fortawesome/fontawesome-free`, `@swc/core`, `@testing-library/dom`, `@types/node`, `@vitest/coverage-v8`, `@vitest/ui`, `axe-core`, `cross-env`, `jsdom`, `lit`, `monaco-editor`, `oxlint`, `typescript`, `uuid`, `vitest-sonar-reporter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HCL-TECH-SOFTWARE/domino-rest-adminclient.git
cd domino-rest-adminclient
git checkout 531e5215b7c9a4021b6ae1dc6dc0bb4d2e51dbfd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
