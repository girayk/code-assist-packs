# yhay81/parapdf

The scan reported no problems. 11 of the 388 checks stayed open.

| | |
|---|---|
| Project | [yhay81/parapdf](https://github.com/yhay81/parapdf) |
| Commit | [`4e2ce70`](https://github.com/yhay81/parapdf/tree/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 259 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 388 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 286 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 91 | The rule does not concern this place or the installed version |
| **Total** | **388** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [yhay81__parapdf.csv](yhay81__parapdf.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-006` | [examples/prototype/src/App.tsx:376](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/examples/prototype/src/App.tsx#L376) | A condition decides whether react#use runs |
| 2 | `REACT-006` | [examples/prototype/src/App.tsx:377](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/examples/prototype/src/App.tsx#L377) | A condition decides whether react#use runs |
| 3 | `REACT-013` | [packages/parapdf/src/react/context.ts:145](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/packages/parapdf/src/react/context.ts#L145) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-013` | [packages/parapdf/src/react/context.ts:473](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/packages/parapdf/src/react/context.ts#L473) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [packages/parapdf/src/react/data.ts:79](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/packages/parapdf/src/react/data.ts#L79) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-014` | [packages/parapdf/src/react/data.ts:79](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/packages/parapdf/src/react/data.ts#L79) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-022` | [packages/parapdf/src/react/forms.ts:16](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/packages/parapdf/src/react/forms.ts#L16) | Unresolved argument of react#useEffectEvent |
| 8 | `REACT-DOM-001` | [examples/prototype/src/compare.tsx:283](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/examples/prototype/src/compare.tsx#L283) | A condition decides whether react-dom/client#createRoot runs |
| 9 | `REACT-DOM-015` | [packages/parapdf/src/react/preload.ts:27](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/packages/parapdf/src/react/preload.ts#L27) | A condition decides whether react-dom#preload runs |
| 10 | `REACT-DOM-016` | [packages/parapdf/src/react/preload.ts:27](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/packages/parapdf/src/react/preload.ts#L27) | A condition decides whether react-dom#preload runs |
| 11 | `REACT-DOM-025` | [packages/parapdf/src/react/preload.ts:27](https://github.com/yhay81/parapdf/blob/4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34/packages/parapdf/src/react/preload.ts#L27) | A condition decides whether react-dom#preload runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 257 | 7 | 0 |
| `next` | 16.4.6 | 0 | 0 | 0 | 90 |
| `react-dom` | 19.3.1 | 0 | 13 | 4 | 0 |
| `playwright` | 1.65.1 | 0 | 8 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `astro` | 7.4.12 | 0 | 3 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **286** | **11** | **91** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 45 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 45 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 4 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 4 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 67 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 10 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 15 | 2 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 6 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 59 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 82 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 8 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-025`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L96-L113) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/markdown-remark`, `@astrojs/react`, `@astrojs/starlight`, `@biomejs/biome`, `@embedpdf/pdfium`, `@rsbuild/core`, `@types/emscripten`, `@types/node`, `@types/react`, `@types/react-dom`, `pdf-lib`, `pdfjs-dist`, `react-pdf`, `react-window`, `terser`, `typescript`, `webpack`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/yhay81/parapdf.git
cd parapdf
git checkout 4e2ce709dfec7cb8e174bb03d4fd8b5634bc9b34
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
