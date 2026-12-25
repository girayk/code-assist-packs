# mmm-05610/ordessa

The scan reported no problems. 12 of the 59 checks stayed open.

| | |
|---|---|
| Project | [mmm-05610/ordessa](https://github.com/mmm-05610/ordessa) |
| Commit | [`bc24c6c`](https://github.com/mmm-05610/ordessa/tree/bc24c6c2615317b123590d52a4e50c9e917b3df2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 838 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 59 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 31 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **59** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mmm-05610__ordessa.csv](mmm-05610__ordessa.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-013` | [apps/desktop/renderer/main.tsx:28](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/apps/desktop/renderer/main.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 2 | `REACT-013` | [apps/desktop/renderer/main.tsx:53](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/apps/desktop/renderer/main.tsx#L53) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-013` | [packages/interfaces/channels/workbench/status-board/src/details/exact-record/index.tsx:7](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/packages/interfaces/channels/workbench/status-board/src/details/exact-record/index.tsx#L7) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-013` | [packages/interfaces/channels/workbench/status-board/src/details/exact-record/index.tsx:11](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/packages/interfaces/channels/workbench/status-board/src/details/exact-record/index.tsx#L11) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [packages/interfaces/channels/workbench/status-board/src/frame/Board.tsx:15](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/packages/interfaces/channels/workbench/status-board/src/frame/Board.tsx#L15) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-013` | [packages/interfaces/channels/workbench/status-board/src/frame/Board.tsx:16](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/packages/interfaces/channels/workbench/status-board/src/frame/Board.tsx#L16) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-014` | [apps/desktop/renderer/main.tsx:28](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/apps/desktop/renderer/main.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-014` | [apps/desktop/renderer/main.tsx:53](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/apps/desktop/renderer/main.tsx#L53) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-014` | [packages/interfaces/channels/workbench/status-board/src/details/exact-record/index.tsx:7](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/packages/interfaces/channels/workbench/status-board/src/details/exact-record/index.tsx#L7) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-014` | [packages/interfaces/channels/workbench/status-board/src/details/exact-record/index.tsx:11](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/packages/interfaces/channels/workbench/status-board/src/details/exact-record/index.tsx#L11) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-014` | [packages/interfaces/channels/workbench/status-board/src/frame/Board.tsx:15](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/packages/interfaces/channels/workbench/status-board/src/frame/Board.tsx#L15) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-014` | [packages/interfaces/channels/workbench/status-board/src/frame/Board.tsx:16](https://github.com/mmm-05610/ordessa/blob/bc24c6c2615317b123590d52a4e50c9e917b3df2/packages/interfaces/channels/workbench/status-board/src/frame/Board.tsx#L16) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.7 | 0 | 24 | 12 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 16 |
| `react-dom` | 19.2.7 | 0 | 7 | 0 | 0 |
| `vite` | 8.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **31** | **12** | **16** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 6 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 6 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 7 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 11 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@agentclientprotocol/claude-agent-acp`, `@agentclientprotocol/codex-acp`, `@agentclientprotocol/sdk`, `@assistant-ui/react`, `@automatalabs/pi-acp`, `@deepseek-ai/dsh`, `@kilocode/cli`, `@lumino/coreutils`, `@lumino/disposable`, `@lumino/signaling`, `@qwen-code/qwen-code`, `@streamdown/cjk`, `@types/node`, `@types/react`, `@types/react-dom`, `electron`, `esbuild`, `jsdom`, `opencode-ai`, `radix-ui`, `react-resizable-panels`, `saxes`, `shiki`, `streamdown`, `typescript`, `use-stick-to-bottom`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mmm-05610/ordessa.git
cd ordessa
git checkout bc24c6c2615317b123590d52a4e50c9e917b3df2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
