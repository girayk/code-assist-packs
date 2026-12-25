# SD-inst/cozyui

The scan reported no problems. 19 of the 1,397 checks stayed open.

| | |
|---|---|
| Project | [SD-inst/cozyui](https://github.com/SD-inst/cozyui) |
| Commit | [`cf3f447`](https://github.com/SD-inst/cozyui/tree/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 534 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,397 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 684 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 694 | The rule does not concern this place or the installed version |
| **Total** | **1,397** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SD-inst__cozyui.csv](SD-inst__cozyui.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RHF-011` | [src/components/controls/ArrayInput.tsx:349](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/ArrayInput.tsx#L349) | Cannot verify react-hook-form#useFieldArray name |
| 2 | `RHF-011` | [src/utils/registeredFields.test.tsx:50](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/utils/registeredFields.test.tsx#L50) | Cannot verify react-hook-form#useFieldArray name |
| 3 | `RHF-012` | [src/components/controls/FileUpload.tsx:76](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/FileUpload.tsx#L76) | Cannot verify react-hook-form#useController name |
| 4 | `RHF-012` | [src/components/controls/LoraInput.tsx:498](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/LoraInput.tsx#L498) | Cannot verify react-hook-form#useController name |
| 5 | `RHF-012` | [src/components/controls/ModelSelectAutocomplete.tsx:55](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/ModelSelectAutocomplete.tsx#L55) | Cannot verify react-hook-form#useController name |
| 6 | `RHF-012` | [src/components/controls/SelectInput.tsx:30](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/SelectInput.tsx#L30) | Cannot verify react-hook-form#useController name |
| 7 | `RHF-012` | [src/components/controls/SliderInput.tsx:12](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/SliderInput.tsx#L12) | Cannot verify react-hook-form#useController name |
| 8 | `RHF-012` | [src/components/controls/TextInput.tsx:19](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/TextInput.tsx#L19) | Cannot verify react-hook-form#useController name |
| 9 | `RHF-012` | [src/components/controls/ToggleInput.tsx:18](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/ToggleInput.tsx#L18) | Cannot verify react-hook-form#useController name |
| 10 | `RHF-012` | [src/components/controls/WidthHeightInput.tsx:70](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/WidthHeightInput.tsx#L70) | Cannot verify react-hook-form#useController name |
| 11 | `RHF-012` | [src/components/controls/WidthHeightInput.tsx:77](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/WidthHeightInput.tsx#L77) | Cannot verify react-hook-form#useController name |
| 12 | `RHF-012` | [src/components/controls/hyv/HYNAG.tsx:29](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/hyv/HYNAG.tsx#L29) | Cannot verify react-hook-form#useController name |
| 13 | `RHF-012` | [src/components/controls/hyv/KJHYCFG.tsx:51](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/hyv/KJHYCFG.tsx#L51) | Cannot verify react-hook-form#useController name |
| 14 | `RHF-012` | [src/components/controls/mask\_editor/MaskEditor.tsx:392](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/mask_editor/MaskEditor.tsx#L392) | Cannot verify react-hook-form#useController name |
| 15 | `RHF-012` | [src/components/controls/wan/KJWanLoopInput.tsx:83](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/wan/KJWanLoopInput.tsx#L83) | Cannot verify react-hook-form#useController name |
| 16 | `RHF-012` | [src/components/controls/wan/WanFLF2V.tsx:9](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/wan/WanFLF2V.tsx#L9) | Cannot verify react-hook-form#useController name |
| 17 | `RHF-012` | [src/components/controls/wan/WanNAG.tsx:27](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/controls/wan/WanNAG.tsx#L27) | Cannot verify react-hook-form#useController name |
| 18 | `RHF-012` | [src/components/tabs/upscale/VideoJoin.tsx:191](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/components/tabs/upscale/VideoJoin.tsx#L191) | Cannot verify react-hook-form#useController name |
| 19 | `TQ-QUERY-012` | [src/hooks/useGet.ts:14](https://github.com/SD-inst/cozyui/blob/cf3f447ce9b5c8e4c0f136d2a551c366aa677c63/src/hooks/useGet.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 584 |
| `@testing-library/react` | 16.3.2 | 0 | 412 | 0 | 0 |
| `react-hook-form` | 7.54.2 | 0 | 197 | 18 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 109 |
| `@reduxjs/toolkit` | 2.5.0 | 0 | 60 | 0 | 0 |
| `@tanstack/react-query` | 5.64.0 | 0 | 15 | 1 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `vite` | 6.0.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **684** | **19** | **694** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 3 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 39 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 5 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 152 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 63 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 310 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 0 | 7 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 9 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 18 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 3 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 31 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 31 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 31 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 31 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 31 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 9 | 0 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 2 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 2 | 16 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 8 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 8 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 8 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 5 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 5 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 5 | 0 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 5 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 8 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 8 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 94 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 7 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 94 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 7 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 89 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 20 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 94 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 19 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 55 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 33 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vite` 6.0.7 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@breezystack/lamejs`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@emotion/react`, `@emotion/styled`, `@eslint/js`, `@fontsource/roboto`, `@mui/icons-material`, `@mui/material`, `@mui/system`, `@mui/x-date-pickers`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/diff`, `@types/jsdom`, `@types/lodash-es`, `@types/node`, `@types/node-polyglot`, `@types/papaparse`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react-swc`, `dayjs`, `dexie`, `dexie-react-hooks`, `diff`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fake-indexeddb`, `fflate`, `globals`, `jsdom`, `lodash-es`, `node-polyglot`, `papaparse`, `react-diff-viewer-continued`, `react-dropzone`, `react-flip-toolkit`, `react-hot-toast`, `react-redux`, `typescript-eslint`, `yet-another-react-lightbox`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SD-inst/cozyui.git
cd cozyui
git checkout cf3f447ce9b5c8e4c0f136d2a551c366aa677c63
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
