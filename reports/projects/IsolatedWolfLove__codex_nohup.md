# IsolatedWolfLove/codex_nohup

The scan reported no problems. 13 of the 231 checks stayed open.

| | |
|---|---|
| Project | [IsolatedWolfLove/codex_nohup](https://github.com/IsolatedWolfLove/codex_nohup), "Persistent SSH terminal sessions for Linux and Windows" |
| Commit | [`2e9ad68`](https://github.com/IsolatedWolfLove/codex_nohup/tree/2e9ad685d181d4bc9621125a5784c32dc820b2c7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 122 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 231 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 217 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **231** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IsolatedWolfLove__codex_nohup.csv](IsolatedWolfLove__codex_nohup.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-013` | [src/renderer/src/ClipboardHistory.tsx:9](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/ClipboardHistory.tsx#L9) | Unresolved argument of react#useSyncExternalStore |
| 2 | `REACT-013` | [src/renderer/src/TransferCenter.tsx:68](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/TransferCenter.tsx#L68) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-013` | [src/renderer/src/TransferCenter.tsx:85](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/TransferCenter.tsx#L85) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-013` | [src/renderer/src/TransferCenter.tsx:144](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/TransferCenter.tsx#L144) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-014` | [src/renderer/src/ClipboardHistory.tsx:9](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/ClipboardHistory.tsx#L9) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-014` | [src/renderer/src/TransferCenter.tsx:68](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/TransferCenter.tsx#L68) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-014` | [src/renderer/src/TransferCenter.tsx:85](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/TransferCenter.tsx#L85) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-014` | [src/renderer/src/TransferCenter.tsx:144](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/TransferCenter.tsx#L144) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-DOM-003` | [src/renderer/src/FileBrowser.tsx:321](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/FileBrowser.tsx#L321) | A condition decides whether react-dom#createPortal runs |
| 10 | `REACT-DOM-003` | [src/renderer/src/MobileKeys.tsx:49](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/MobileKeys.tsx#L49) | A condition decides whether react-dom#createPortal runs |
| 11 | `REACT-DOM-003` | [src/renderer/src/TerminalAttachments.tsx:170](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/TerminalAttachments.tsx#L170) | A condition decides whether react-dom#createPortal runs |
| 12 | `REACT-DOM-003` | [src/renderer/src/TerminalAttachments.tsx:174](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/TerminalAttachments.tsx#L174) | A condition decides whether react-dom#createPortal runs |
| 13 | `REACT-DOM-003` | [src/renderer/src/use-terminal-clipboard.tsx:178](https://github.com/IsolatedWolfLove/codex_nohup/blob/2e9ad685d181d4bc9621125a5784c32dc820b2c7/src/renderer/src/use-terminal-clipboard.tsx#L178) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 180 | 8 | 0 |
| `vitest` | 5.1.0 | 0 | 28 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 4 | 5 | 0 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 5 | 0 | 1 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **217** | **13** | **1** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 4 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 4 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 73 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 98 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 5 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 16 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/react`, `@types/react-dom`, `@wailsio/runtime`, `@xterm/addon-fit`, `@xterm/addon-webgl`, `@xterm/xterm`, `lucide-react`, `pdfjs-dist`, `react-markdown`, `remark-gfm`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IsolatedWolfLove/codex_nohup.git
cd codex_nohup
git checkout 2e9ad685d181d4bc9621125a5784c32dc820b2c7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
