# jins-coder/uReact

The scan reported no problems. 37 of the 200 checks stayed open.

| | |
|---|---|
| Project | [jins-coder/uReact](https://github.com/jins-coder/uReact), "A developer-first reactive framework built on top of React to eliminate hook boilerplate and simplify state, forms, and async flows." |
| Commit | [`65db4a4`](https://github.com/jins-coder/uReact/tree/65db4a409c4c526cdc7aac4873f95ec3c22be24b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 110 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 200 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 151 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **200** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jins-coder__uReact.csv](jins-coder__uReact.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-005` | [src/system/actions/helpers.ts:92](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/helpers.ts#L92) | A condition decides whether react#useContext runs |
| 2 | `REACT-013` | [src/system/components/DevTools.tsx:41](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/components/DevTools.tsx#L41) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-013` | [src/system/components/SignalValue.tsx:22](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/components/SignalValue.tsx#L22) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-013` | [src/system/core/history.ts:152](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/history.ts#L152) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [src/system/core/history.ts:160](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/history.ts#L160) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-013` | [src/system/core/state.ts:201](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/state.ts#L201) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-013` | [src/system/core/state.ts:399](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/state.ts#L399) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-013` | [src/system/core/state.ts:417](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/state.ts#L417) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-013` | [src/system/query/useQuery.ts:46](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/query/useQuery.ts#L46) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [src/system/router/router.tsx:97](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/router/router.tsx#L97) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-014` | [src/system/components/SignalValue.tsx:22](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/components/SignalValue.tsx#L22) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-014` | [src/system/core/history.ts:152](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/history.ts#L152) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-014` | [src/system/core/history.ts:160](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/history.ts#L160) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-014` | [src/system/core/state.ts:201](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/state.ts#L201) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-014` | [src/system/core/state.ts:399](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/state.ts#L399) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-014` | [src/system/core/state.ts:417](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/state.ts#L417) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-014` | [src/system/query/useQuery.ts:46](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/query/useQuery.ts#L46) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-014` | [src/system/router/router.tsx:97](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/router/router.tsx#L97) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-018` | [src/system/core/effect.ts:49](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/effect.ts#L49) | Unresolved argument of react#useEffect |
| 20 | `REACT-018` | [src/system/core/state.ts:416](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/core/state.ts#L416) | Unresolved argument of react#useMemo |
| 21 | `REACT-018` | [src/system/hooks/useAsync.ts:145](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/hooks/useAsync.ts#L145) | Unresolved argument of react#useEffect |
| 22 | `REACT-DOM-001` | [src/projects/docs-portal/main.tsx:8](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/projects/docs-portal/main.tsx#L8) | A condition decides whether react-dom/client#default.createRoot runs |
| 23 | `REACT-DOM-013` | [src/system/actions/resources.ts:91](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L91) | A condition decides whether react-dom#prefetchDNS runs |
| 24 | `REACT-DOM-014` | [src/system/actions/resources.ts:105](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L105) | A condition decides whether react-dom#preconnect runs |
| 25 | `REACT-DOM-015` | [src/system/actions/resources.ts:54](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L54) | A condition decides whether react-dom#preload runs |
| 26 | `REACT-DOM-016` | [src/system/actions/resources.ts:54](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L54) | A condition decides whether react-dom#preload runs |
| 27 | `REACT-DOM-017` | [src/system/actions/resources.ts:120](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L120) | A condition decides whether react-dom#preloadModule runs |
| 28 | `REACT-DOM-018` | [src/system/actions/resources.ts:70](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L70) | A condition decides whether react-dom#preinit runs |
| 29 | `REACT-DOM-019` | [src/system/actions/resources.ts:70](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L70) | A condition decides whether react-dom#preinit runs |
| 30 | `REACT-DOM-020` | [src/system/actions/resources.ts:134](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L134) | A condition decides whether react-dom#preinitModule runs |
| 31 | `REACT-DOM-021` | [src/system/actions/helpers.ts:36](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/helpers.ts#L36) | A condition decides whether react-dom#requestFormReset runs |
| 32 | `REACT-DOM-022` | [src/system/actions/resources.ts:105](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L105) | A condition decides whether react-dom#preconnect runs |
| 33 | `REACT-DOM-023` | [src/system/actions/resources.ts:120](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L120) | A condition decides whether react-dom#preloadModule runs |
| 34 | `REACT-DOM-024` | [src/system/actions/resources.ts:134](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L134) | A condition decides whether react-dom#preinitModule runs |
| 35 | `REACT-DOM-025` | [src/system/actions/resources.ts:54](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L54) | A condition decides whether react-dom#preload runs |
| 36 | `REACT-DOM-026` | [src/system/actions/resources.ts:70](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L70) | A condition decides whether react-dom#preinit runs |
| 37 | `REACT-DOM-028` | [src/system/actions/resources.ts:134](https://github.com/jins-coder/uReact/blob/65db4a409c4c526cdc7aac4873f95ec3c22be24b/src/system/actions/resources.ts#L134) | A condition decides whether react-dom#preinitModule runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.0.0 | 0 | 151 | 21 | 0 |
| `react-dom` | 19.0.0 | 0 | 0 | 16 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **151** | **37** | **12** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 9 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 8 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 37 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 15 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 94 | 3 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-013`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L24-L31) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-014`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L75) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-017`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L178) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L268-L290) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-021`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/ReactDOMSharedInternals.js#L27-L36) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-022`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-023`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L177) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-024`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L268-L290) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-025`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L96-L113) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-026`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L217-L228) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-028`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L280-L285) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 5.4.21 (rules cover 8.x).
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/react`, `@types/react-dom`, `@types/vscode`, `@vscode/vsce`, `clsx`, `lucide-react`, `prism-react-renderer`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jins-coder/uReact.git
cd uReact
git checkout 65db4a409c4c526cdc7aac4873f95ec3c22be24b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
