# darakuneko/gpk_fwbuilder

The scan reported no problems. 6 of the 97 checks stayed open.

| | |
|---|---|
| Project | [darakuneko/gpk_fwbuilder](https://github.com/darakuneko/gpk_fwbuilder), "GPK FWBuilder" |
| Commit | [`7fe5083`](https://github.com/darakuneko/gpk_fwbuilder/tree/7fe5083d1d3a7267fa2d060b3ff3477c3b05fb96) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 47 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 97 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 76 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **97** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [darakuneko__gpk_fwbuilder.csv](darakuneko__gpk_fwbuilder.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [command.ts:272](https://github.com/darakuneko/gpk_fwbuilder/blob/7fe5083d1d3a7267fa2d060b3ff3477c3b05fb96/command.ts#L272) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-005` | [command.ts:276](https://github.com/darakuneko/gpk_fwbuilder/blob/7fe5083d1d3a7267fa2d060b3ff3477c3b05fb96/command.ts#L276) | Cannot verify axios#default baseUrl, withXsrfToken |
| 3 | `AXIOS-008` | [command.ts:272](https://github.com/darakuneko/gpk_fwbuilder/blob/7fe5083d1d3a7267fa2d060b3ff3477c3b05fb96/command.ts#L272) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 4 | `AXIOS-008` | [command.ts:276](https://github.com/darakuneko/gpk_fwbuilder/blob/7fe5083d1d3a7267fa2d060b3ff3477c3b05fb96/command.ts#L276) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 5 | `AXIOS-011` | [command.ts:272](https://github.com/darakuneko/gpk_fwbuilder/blob/7fe5083d1d3a7267fa2d060b3ff3477c3b05fb96/command.ts#L272) | Cannot verify axios#default validateStatus |
| 6 | `AXIOS-011` | [command.ts:276](https://github.com/darakuneko/gpk_fwbuilder/blob/7fe5083d1d3a7267fa2d060b3ff3477c3b05fb96/command.ts#L276) | Cannot verify axios#default validateStatus |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.6 | 0 | 49 | 0 | 0 |
| `axios` | 1.16.1 | 0 | 22 | 6 | 13 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 4 | 0 | 2 |
| `react-dom` | 19.2.6 | 0 | 1 | 0 | 0 |
| `vite` | 8.0.14 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **76** | **6** | **15** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 5 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 2 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 2 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 5 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 18 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `express`, `multer`, `vite`, so their rules did not run.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electron/notarize`, `@eslint-react/eslint-plugin`, `@eslint/js`, `@tailwindcss/vite`, `@types/electron`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `ansi-to-html`, `body-parser`, `cross-env`, `dotenv`, `electron`, `electron-builder`, `electron-store`, `eslint`, `eslint-plugin-import`, `eslint-plugin-import-x`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-unused-imports`, `flowbite`, `flowbite-react`, `form-data`, `globals`, `html-react-parser`, `react-icons`, `rollup-plugin-visualizer`, `typescript`, `typescript-eslint`, `vite-plugin-electron`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/darakuneko/gpk_fwbuilder.git
cd gpk_fwbuilder
git checkout 7fe5083d1d3a7267fa2d060b3ff3477c3b05fb96
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
