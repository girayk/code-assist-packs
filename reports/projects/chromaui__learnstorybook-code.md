# chromaui/learnstorybook-code

The scan reported no problems. 10 of the 29 checks stayed open.

| | |
|---|---|
| Project | [chromaui/learnstorybook-code](https://github.com/chromaui/learnstorybook-code), "Starter template to get up and running quickly with React and Storybook" |
| Commit | [`64310d5`](https://github.com/chromaui/learnstorybook-code/tree/64310d557e07faa04e5a352d5e5d4c427277cb46) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 22 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **29** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chromaui__learnstorybook-code.csv](chromaui__learnstorybook-code.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RTK-001` | [src/components/TaskList.stories.tsx:36](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L36) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 2 | `RTK-002` | [src/components/TaskList.stories.tsx:36](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L36) | Cannot verify @reduxjs/toolkit#configureStore middleware |
| 3 | `RTK-003` | [src/components/TaskList.stories.tsx:36](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L36) | Cannot verify @reduxjs/toolkit#configureStore enhancers |
| 4 | `RTK-004` | [src/components/TaskList.stories.tsx:38](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L38) | Cannot verify @reduxjs/toolkit#createSlice extraReducers |
| 5 | `RTK-008` | [src/components/TaskList.stories.tsx:38](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L38) | Cannot verify @reduxjs/toolkit#createSlice name |
| 6 | `RTK-009` | [src/components/TaskList.stories.tsx:38](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L38) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 7 | `RTK-009` | [src/lib/store.ts:53](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/lib/store.ts#L53) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 8 | `RTK-010` | [src/components/TaskList.stories.tsx:38](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L38) | Cannot verify @reduxjs/toolkit#createSlice reducers |
| 9 | `RTK-014` | [src/components/TaskList.stories.tsx:36](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L36) | Cannot verify @reduxjs/toolkit#configureStore reducer, middleware, devTools, duplicateMiddlewareCheck, preloadedState, enhancers |
| 10 | `RTK-015` | [src/components/TaskList.stories.tsx:36](https://github.com/chromaui/learnstorybook-code/blob/64310d557e07faa04e5a352d5e5d4c427277cb46/src/components/TaskList.stories.tsx#L36) | Cannot verify @reduxjs/toolkit#configureStore devTools |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@reduxjs/toolkit` | 2.11.2 | 0 | 10 | 10 | 0 |
| `@vitejs/plugin-react` | 5.1.2 | 0 | 0 | 0 | 6 |
| `react` | 19.2.3 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 1 | 0 | 0 |
| `playwright` | 1.57.0 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| `vitest` | 4.0.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **10** | **6** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 1 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 1 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 1 | 1 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 1 | 1 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 2 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 1 | 1 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 1 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 1 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.2 (rules cover 6.x), `vite` 7.3.1 (rules cover 8.x), `vitest` 4.0.16 (rules cover 5.x).
- **No matching code.** The rules for `playwright` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chromatic-com/storybook`, `@eslint/js`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `chromatic`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-storybook`, `globals`, `msw`, `msw-storybook-addon`, `react-redux`, `storybook`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chromaui/learnstorybook-code.git
cd learnstorybook-code
git checkout 64310d557e07faa04e5a352d5e5d4c427277cb46
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
