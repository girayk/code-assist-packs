# nitrojs-dev/nitro

The scan reported no problems. 11 of the 39 checks stayed open.

| | |
|---|---|
| Project | [nitrojs-dev/nitro](https://github.com/nitrojs-dev/nitro), "A React metaframework with TanStack Query-like data fetching, SSR, and Vite integration" |
| Commit | [`264987e`](https://github.com/nitrojs-dev/nitro/tree/264987eb731f27783d1d24404477fed91ff9676f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 34 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 39 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 28 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **39** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nitrojs-dev__nitro.csv](nitrojs-dev__nitro.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [src/router.ts:130](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/router.ts#L130) | A condition decides whether react#createElement runs |
| 2 | `REACT-ROUTER-005` | [src/router.ts:109](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/router.ts#L109) | Unresolved argument of react-router#createBrowserRouter |
| 3 | `REACT-ROUTER-006` | [src/router.ts:135](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/router.ts#L135) | Unresolved argument of react-router#createStaticHandler |
| 4 | `REACT-ROUTER-007` | [src/router.ts:128](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/router.ts#L128) | Unresolved argument of react-router#createStaticRouter |
| 5 | `REACT-ROUTER-012` | [src/router.ts:109](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/router.ts#L109) | Cannot verify react-router#createBrowserRouter basename, getContext, future, hydrationData, instrumentations, dataStrategy, patchRoutesOnNavigation, window |
| 6 | `VITE-REACT-002` | [src/vite.ts:32](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/vite.ts#L32) | Cannot verify @vitejs/plugin-react#default babel |
| 7 | `VITE-REACT-003` | [src/vite.ts:32](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/vite.ts#L32) | Cannot verify @vitejs/plugin-react#default fastRefresh, jsxPure |
| 8 | `VITE-REACT-004` | [src/vite.ts:32](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/vite.ts#L32) | Cannot verify @vitejs/plugin-react#default disableOxcRecommendation |
| 9 | `VITE-REACT-005` | [src/vite.ts:32](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/vite.ts#L32) | Cannot verify @vitejs/plugin-react#default compiler.logDiagnostics |
| 10 | `VITE-REACT-006` | [src/vite.ts:32](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/vite.ts#L32) | Cannot verify @vitejs/plugin-react#default compiler |
| 11 | `VITE-REACT-007` | [src/vite.ts:32](https://github.com/nitrojs-dev/nitro/blob/264987eb731f27783d1d24404477fed91ff9676f/src/vite.ts#L32) | Cannot verify @vitejs/plugin-react#default jsxImportSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.3, 19.3.1 | 0 | 21 | 1 | 0 |
| `@vitejs/plugin-react` | 5.1.2, 6.3.1 | 0 | 1 | 6 | 0 |
| `react-router` | 7.11.0, 8.5.5 | 0 | 1 | 4 | 0 |
| `react-dom` | 19.2.3, 19.3.1 | 0 | 2 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 2 | 0 | 0 |
| `vite` | 8.0.0-beta.5, 8.4.4 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **28** | **11** | **0** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-006`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-007`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L392) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 1 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.2 (rules cover 6.x), `react-router` 7.11.0 (rules cover 8.x).
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `react`, `react-dom`, `react-router`, `vite`, so their rules did not run.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@remix-run/node-fetch-server`, `@swc/react-compiler`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `nitro-js`, `typescript`, `unplugin-swc`, `vite-plugin-dts`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nitrojs-dev/nitro.git
cd nitro
git checkout 264987eb731f27783d1d24404477fed91ff9676f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
