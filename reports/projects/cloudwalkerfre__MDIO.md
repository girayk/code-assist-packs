# cloudwalkerfre/MDIO

The scan reported no problems. 56 of the 237 checks stayed open.

| | |
|---|---|
| Project | [cloudwalkerfre/MDIO](https://github.com/cloudwalkerfre/MDIO) |
| Commit | [`5505429`](https://github.com/cloudwalkerfre/MDIO/tree/5505429f283d571afca20969d5b437dfb9154842) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 143 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 237 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 181 | The code follows the rule |
| Open | 56 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **237** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cloudwalkerfre__MDIO.csv](cloudwalkerfre__MDIO.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 56 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **56** | |

<details>
<summary>All 56 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [mdio\_ui/lib/mods/ui\_core/src/render/NodeView.jsx:107](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_core/src/render/NodeView.jsx#L107) | Unresolved argument of react#createElement |
| 2 | `REACT-001` | [mdio\_ui/lib/mods/ui\_router/src/router.jsx:45](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_router/src/router.jsx#L45) | Unresolved argument of react#createElement |
| 3 | `REACT-001` | [mdio\_ui/lib/mods/ui\_router/src/router.jsx:93](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_router/src/router.jsx#L93) | Unresolved argument of react#createElement |
| 4 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:194](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L194) | Unresolved argument of react#createElement |
| 5 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:200](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L200) | Unresolved argument of react#createElement |
| 6 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:201](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L201) | Unresolved argument of react#createElement |
| 7 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:202](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L202) | Unresolved argument of react#createElement |
| 8 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:206](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L206) | Unresolved argument of react#createElement |
| 9 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:213](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L213) | Unresolved argument of react#createElement |
| 10 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:234](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L234) | Unresolved argument of react#createElement |
| 11 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:236](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L236) | Unresolved argument of react#createElement |
| 12 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:243](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L243) | Unresolved argument of react#createElement |
| 13 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/basic\_render.jsx:245](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/basic_render.jsx#L245) | Unresolved argument of react#createElement |
| 14 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:206](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L206) | Unresolved argument of react#createElement |
| 15 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:207](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L207) | Unresolved argument of react#createElement |
| 16 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:232](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L232) | Unresolved argument of react#createElement |
| 17 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:235](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L235) | Unresolved argument of react#createElement |
| 18 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:304](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L304) | Unresolved argument of react#createElement |
| 19 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:316](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L316) | Unresolved argument of react#createElement |
| 20 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:318](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L318) | Unresolved argument of react#createElement |
| 21 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:318](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L318) | Unresolved argument of react#createElement |
| 22 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:319](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L319) | Unresolved argument of react#createElement |
| 23 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:334](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L334) | Unresolved argument of react#createElement |
| 24 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:335](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L335) | Unresolved argument of react#createElement |
| 25 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:349](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L349) | Unresolved argument of react#createElement |
| 26 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:391](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L391) | Unresolved argument of react#createElement |
| 27 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:392](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L392) | Unresolved argument of react#createElement |
| 28 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:392](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L392) | Unresolved argument of react#createElement |
| 29 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:392](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L392) | Unresolved argument of react#createElement |
| 30 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:394](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L394) | Unresolved argument of react#createElement |
| 31 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:408](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L408) | Unresolved argument of react#createElement |
| 32 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:418](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L418) | Unresolved argument of react#createElement |
| 33 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:418](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L418) | Unresolved argument of react#createElement |
| 34 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:456](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L456) | Unresolved argument of react#createElement |
| 35 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:457](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L457) | Unresolved argument of react#createElement |
| 36 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:461](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L461) | Unresolved argument of react#createElement |
| 37 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:473](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L473) | Unresolved argument of react#createElement |
| 38 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:485](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L485) | Unresolved argument of react#createElement |
| 39 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:487](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L487) | Unresolved argument of react#createElement |
| 40 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:487](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L487) | Unresolved argument of react#createElement |
| 41 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:488](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L488) | Unresolved argument of react#createElement |
| 42 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:488](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L488) | Unresolved argument of react#createElement |
| 43 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:488](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L488) | Unresolved argument of react#createElement |
| 44 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:494](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L494) | Unresolved argument of react#createElement |
| 45 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:495](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L495) | Unresolved argument of react#createElement |
| 46 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:507](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L507) | Unresolved argument of react#createElement |
| 47 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:510](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L510) | Unresolved argument of react#createElement |
| 48 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:522](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L522) | Unresolved argument of react#createElement |
| 49 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:533](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L533) | Unresolved argument of react#createElement |
| 50 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:560](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L560) | Unresolved argument of react#createElement |
| 51 | `REACT-001` | [mdio\_ui/lib/mods/ui\_std/src/std.js:562](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_std/src/std.js#L562) | Unresolved argument of react#createElement |
| 52 | `REACT-003` | [mdio\_ui/lib/mods/ui\_core/src/render/NodeView.jsx:109](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_core/src/render/NodeView.jsx#L109) | Unresolved argument of react#memo |
| 53 | `REACT-DOM-003` | [mdio\_ui/lib/mods/ui\_devview/src/DevView.jsx:392](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_devview/src/DevView.jsx#L392) | Unresolved argument of react-dom#createPortal |
| 54 | `REACT-DOM-003` | [mdio\_ui/lib/mods/ui\_devview/src/DevView.jsx:403](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_devview/src/DevView.jsx#L403) | Unresolved argument of react-dom#createPortal |
| 55 | `REACT-DOM-003` | [mdio\_ui/lib/mods/ui\_devview/src/DevView.jsx:436](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_devview/src/DevView.jsx#L436) | Unresolved argument of react-dom#createPortal |
| 56 | `REACT-DOM-003` | [mdio\_ui/lib/mods/ui\_devview/src/chrome/Footer.jsx:57](https://github.com/cloudwalkerfre/MDIO/blob/5505429f283d571afca20969d5b437dfb9154842/mdio_ui/lib/mods/ui_devview/src/chrome/Footer.jsx#L57) | Unresolved argument of react-dom#createPortal |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0, 19.3.1 | 0 | 181 | 52 | 0 |
| `react-dom` | 19.3.0, 19.3.1 | 0 | 0 | 4 | 0 |
| `tailwindcss` | 0.0.0-insiders.fa81d69 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **181** | **56** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 97 | 51 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 27 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 42 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 0.0.0-insiders.fa81d69 (rules cover 4.x).
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@esmap/guard`, `@esmx/router`, `@esmx/router-react`, `@esmx/vite`, `@monaco-editor/react`, `@tailwindcss/vite`, `dompurify`, `esbuild`, `katex`, `mermaid`, `mobx`, `mobx-react-lite`, `mobx-state-tree`, `monaco-editor`, `shiki`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cloudwalkerfre/MDIO.git
cd MDIO
git checkout 5505429f283d571afca20969d5b437dfb9154842
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
