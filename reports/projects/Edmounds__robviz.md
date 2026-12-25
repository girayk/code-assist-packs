# Edmounds/robviz

The scan reported no problems. 35 of the 457 checks stayed open.

| | |
|---|---|
| Project | [Edmounds/robviz](https://github.com/Edmounds/robviz), "Web 机器人上位机：浏览器直连 foxglove_bridge 的 rviz/rqt 替代品，含 3D 可视化、地图/点云编辑、布局配置与插件系统" |
| Commit | [`dcbaa49`](https://github.com/Edmounds/robviz/tree/dcbaa49210302294fadd6c8b9e6feef55bad5d80) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 457 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 389 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **457** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Edmounds__robviz.csv](Edmounds__robviz.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-016` | [plugins/plot/index.js:2562](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2562) | Unresolved argument of react#useEffect |
| 2 | `REACT-016` | [plugins/plot/index.js:2565](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2565) | Unresolved argument of react#useEffect |
| 3 | `REACT-016` | [plugins/plot/index.js:2571](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2571) | Unresolved argument of react#useEffect |
| 4 | `REACT-016` | [plugins/plot/index.js:2616](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2616) | Unresolved argument of react#useEffect |
| 5 | `REACT-016` | [plugins/plot/index.js:2647](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2647) | Unresolved argument of react#useEffect |
| 6 | `REACT-016` | [plugins/plot/index.js:2657](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2657) | Unresolved argument of react#useEffect |
| 7 | `REACT-016` | [plugins/plot/index.js:2659](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2659) | Unresolved argument of react#useEffect |
| 8 | `REACT-016` | [plugins/terminal/index.js:13575](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13575) | Unresolved argument of react#useEffect |
| 9 | `REACT-016` | [plugins/terminal/index.js:13612](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13612) | Unresolved argument of react#useEffect |
| 10 | `REACT-016` | [plugins/terminal/index.js:13625](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13625) | Unresolved argument of react#useEffect |
| 11 | `REACT-016` | [plugins/terminal/index.js:13636](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13636) | Unresolved argument of react#useEffect |
| 12 | `REACT-016` | [plugins/terminal/index.js:13642](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13642) | Unresolved argument of react#useEffect |
| 13 | `REACT-016` | [plugins/terminal/index.js:13782](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13782) | Unresolved argument of react#useEffect |
| 14 | `REACT-016` | [plugins/terminal/index.js:13791](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13791) | Unresolved argument of react#useEffect |
| 15 | `REACT-018` | [plugins/plot/index.js:2562](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2562) | Unresolved argument of react#useEffect |
| 16 | `REACT-018` | [plugins/plot/index.js:2565](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2565) | Unresolved argument of react#useEffect |
| 17 | `REACT-018` | [plugins/plot/index.js:2571](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2571) | Unresolved argument of react#useEffect |
| 18 | `REACT-018` | [plugins/plot/index.js:2616](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2616) | Unresolved argument of react#useEffect |
| 19 | `REACT-018` | [plugins/plot/index.js:2647](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2647) | Unresolved argument of react#useEffect |
| 20 | `REACT-018` | [plugins/plot/index.js:2657](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2657) | Unresolved argument of react#useEffect |
| 21 | `REACT-018` | [plugins/plot/index.js:2659](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/plot/index.js#L2659) | Unresolved argument of react#useEffect |
| 22 | `REACT-018` | [plugins/terminal/index.js:13575](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13575) | Unresolved argument of react#useEffect |
| 23 | `REACT-018` | [plugins/terminal/index.js:13612](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13612) | Unresolved argument of react#useEffect |
| 24 | `REACT-018` | [plugins/terminal/index.js:13625](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13625) | Unresolved argument of react#useEffect |
| 25 | `REACT-018` | [plugins/terminal/index.js:13636](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13636) | Unresolved argument of react#useEffect |
| 26 | `REACT-018` | [plugins/terminal/index.js:13642](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13642) | Unresolved argument of react#useEffect |
| 27 | `REACT-018` | [plugins/terminal/index.js:13782](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13782) | Unresolved argument of react#useEffect |
| 28 | `REACT-018` | [plugins/terminal/index.js:13791](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13791) | Unresolved argument of react#useEffect |
| 29 | `REACT-DOM-003` | [plugins/terminal/index.js:13800](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/plugins/terminal/index.js#L13800) | A condition decides whether react-dom#createPortal runs |
| 30 | `REACT-DOM-003` | [src/app/App.tsx:1391](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/src/app/App.tsx#L1391) | A condition decides whether react-dom#createPortal runs |
| 31 | `ZOD-027` | [scripts/plugin-files.ts:76](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/scripts/plugin-files.ts#L76) | A condition decides whether zod#z.object runs |
| 32 | `ZOD-031` | [scripts/plugin-files.ts:76](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/scripts/plugin-files.ts#L76) | A condition decides whether zod#z.array runs |
| 33 | `ZOD-056` | [scripts/plugin-files.ts:76](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/scripts/plugin-files.ts#L76) | A condition decides whether zod#z.string runs |
| 34 | `ZOD-056` | [scripts/plugin-files.ts:76](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/scripts/plugin-files.ts#L76) | A condition decides whether zod#z.number runs |
| 35 | `ZOD-056` | [scripts/plugin-files.ts:76](https://github.com/Edmounds/robviz/blob/dcbaa49210302294fadd6c8b9e6feef55bad5d80/scripts/plugin-files.ts#L76) | A condition decides whether zod#z.number runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 214 | 28 | 0 |
| `zod` | 4.4.3 | 0 | 164 | 5 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 29 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 8 | 0 | 4 |
| `react-dom` | 19.2.8 | 0 | 3 | 2 | 0 |
| `vite` | 8.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **389** | **35** | **33** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 45 | 14 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 134 | 14 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 6 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 8 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 15 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 39 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 23 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 85 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, `react-dom`, `zod`, so their rules did not run.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@foxglove/rosmsg`, `@foxglove/rosmsg2-serialization`, `@foxglove/ws-protocol`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@types/ws`, `@xterm/addon-fit`, `@xterm/xterm`, `dockview-react`, `lucide-react`, `node-pty`, `oxlint`, `react-resizable-panels`, `three`, `tsx`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Edmounds/robviz.git
cd robviz
git checkout dcbaa49210302294fadd6c8b9e6feef55bad5d80
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
