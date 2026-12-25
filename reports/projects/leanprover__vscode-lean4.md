# leanprover/vscode-lean4

The scan reported no problems. 7 of the 218 checks stayed open.

| | |
|---|---|
| Project | [leanprover/vscode-lean4](https://github.com/leanprover/vscode-lean4) |
| Commit | [`ae9dcd7`](https://github.com/leanprover/vscode-lean4/tree/ae9dcd79a37a21bcda32ed8994532e06ce1253c9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 178 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 218 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 130 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 81 | The rule does not concern this place or the installed version |
| **Total** | **218** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [leanprover__vscode-lean4.csv](leanprover__vscode-lean4.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [lean4-infoview/src/infoview/userWidget.tsx:129](https://github.com/leanprover/vscode-lean4/blob/ae9dcd79a37a21bcda32ed8994532e06ce1253c9/lean4-infoview/src/infoview/userWidget.tsx#L129) | A condition decides whether react#createElement runs |
| 2 | `REACT-013` | [lean4-infoview/src/infoview/diagnosticsStore.tsx:108](https://github.com/leanprover/vscode-lean4/blob/ae9dcd79a37a21bcda32ed8994532e06ce1253c9/lean4-infoview/src/infoview/diagnosticsStore.tsx#L108) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-013` | [lean4-infoview/src/infoview/persistentState.ts:50](https://github.com/leanprover/vscode-lean4/blob/ae9dcd79a37a21bcda32ed8994532e06ce1253c9/lean4-infoview/src/infoview/persistentState.ts#L50) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-018` | [lean4-infoview/src/infoview/util.ts:96](https://github.com/leanprover/vscode-lean4/blob/ae9dcd79a37a21bcda32ed8994532e06ce1253c9/lean4-infoview/src/infoview/util.ts#L96) | Unresolved argument of react#useEffect |
| 5 | `REACT-018` | [lean4-infoview/src/infoview/util.ts:120](https://github.com/leanprover/vscode-lean4/blob/ae9dcd79a37a21bcda32ed8994532e06ce1253c9/lean4-infoview/src/infoview/util.ts#L120) | Unresolved argument of react#useEffect |
| 6 | `REACT-018` | [lean4-infoview/src/infoview/util.ts:158](https://github.com/leanprover/vscode-lean4/blob/ae9dcd79a37a21bcda32ed8994532e06ce1253c9/lean4-infoview/src/infoview/util.ts#L158) | Unresolved argument of react#useEffect |
| 7 | `REACT-018` | [lean4-infoview/src/infoview/util.ts:425](https://github.com/leanprover/vscode-lean4/blob/ae9dcd79a37a21bcda32ed8994532e06ce1253c9/lean4-infoview/src/infoview/util.ts#L425) | Unresolved argument of react#useCallback |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 127 | 7 | 0 |
| `zod` | 3.23.8 | 0 | 0 | 0 | 81 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **130** | **7** | **81** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 43 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 45 | 4 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 6 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 31 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 7 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 37 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 2.1.9 (rules cover 5.x), `zod` 3.23.8 (rules cover 4.x).
- **No rule pack.** 76 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@floating-ui/react`, `@puppeteer/browsers`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@rollup/plugin-terser`, `@rollup/plugin-typescript`, `@rollup/plugin-url`, `@shikijs/core`, `@shikijs/engine-javascript`, `@shikijs/types`, `@types/markdown-it`, `@types/mocha`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/sinon`, `@types/vscode`, `@types/vscode-webview`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vscode-elements/elements`, `@vscode-elements/react-elements`, `@vscode/codicons`, `@vscode/test-cli`, `@vscode/test-electron`, `@vscode/vsce`, `@wdio/cli`, `@wdio/globals`, `@wdio/junit-reporter`, `@wdio/local-runner`, `@wdio/mocha-framework`, `@wdio/spec-reporter`, `copy-webpack-plugin`, `es-module-lexer`, `es-module-shims`, `eslint`, `eslint-config-prettier`, `eslint-plugin-react-hooks`, `glob`, `husky`, `jsdom`, `lint-staged`, `markdown-it`, `markdown-it-anchor`, `mathjax-full`, `mocha`, `nx`, `ovsx`, `prettier`, `prettier-plugin-organize-imports`, `react-fast-compare`, `react-markdown`, `rehype-mathjax`, `remark-math`, `rollup`, `rollup-plugin-css-only`, `semver`, `sinon`, `source-map-loader`, `string-replace-loader`, `tachyons`, `ts-loader`, `typedoc`, `typedoc-plugin-mdn-links`, `typescript`, `vscode-languageclient`, `vscode-languageserver-protocol`, `vscode-shiki-bridge`, `vscode-tmgrammar-test`, `wdio-vscode-service`, `webdriverio`, `webpack`, `webpack-cli`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/leanprover/vscode-lean4.git
cd vscode-lean4
git checkout ae9dcd79a37a21bcda32ed8994532e06ce1253c9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
