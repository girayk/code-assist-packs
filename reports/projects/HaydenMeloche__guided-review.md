# HaydenMeloche/guided-review

The scan reported no problems. 5 of the 548 checks stayed open.

| | |
|---|---|
| Project | [HaydenMeloche/guided-review](https://github.com/HaydenMeloche/guided-review), "Read a code change the way the code runs, in your terminal: a tour of a pull request, branch, or working tree, with chapters that follow the code's flow, tests beside each change, and one review to su" |
| Commit | [`5446b5d`](https://github.com/HaydenMeloche/guided-review/tree/5446b5db79078de82c36ae3eadd1d318b1ac5e63) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 339 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 548 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 543 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **548** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HaydenMeloche__guided-review.csv](HaydenMeloche__guided-review.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-006` | [src/tui/CommentEditor.tsx:45](https://github.com/HaydenMeloche/guided-review/blob/5446b5db79078de82c36ae3eadd1d318b1ac5e63/src/tui/CommentEditor.tsx#L45) | Unresolved argument of react#use |
| 2 | `REACT-006` | [src/tui/KeyBar.tsx:104](https://github.com/HaydenMeloche/guided-review/blob/5446b5db79078de82c36ae3eadd1d318b1ac5e63/src/tui/KeyBar.tsx#L104) | Unresolved argument of react#use |
| 3 | `REACT-006` | [src/tui/themed.tsx:37](https://github.com/HaydenMeloche/guided-review/blob/5446b5db79078de82c36ae3eadd1d318b1ac5e63/src/tui/themed.tsx#L37) | Unresolved argument of react#use |
| 4 | `REACT-016` | [src/tui/ChecksScreen.tsx:39](https://github.com/HaydenMeloche/guided-review/blob/5446b5db79078de82c36ae3eadd1d318b1ac5e63/src/tui/ChecksScreen.tsx#L39) | Unresolved argument of react#useEffect |
| 5 | `REACT-016` | [src/tui/ReviewersScreen.tsx:49](https://github.com/HaydenMeloche/guided-review/blob/5446b5db79078de82c36ae3eadd1d318b1ac5e63/src/tui/ReviewersScreen.tsx#L49) | Unresolved argument of react#useEffect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 372 | 5 | 0 |
| `vitest` | 5.0.5 | 0 | 171 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **543** | **5** | **0** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 8 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 14 | 3 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 101 | 2 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 66 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 181 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 99 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 53 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@anthropic-ai/sdk` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@cursor/sdk`, `@eslint/js`, `@types/node`, `@types/react`, `@vitest/coverage-v8`, `@xterm/headless`, `eslint`, `eslint-config-prettier`, `eslint-plugin-react-hooks`, `globals`, `ink`, `ink-testing-library`, `marked`, `meow`, `node-pty`, `prettier`, `shiki`, `string-width`, `tree-sitter-wasms`, `tsx`, `typescript`, `typescript-eslint`, `web-tree-sitter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HaydenMeloche/guided-review.git
cd guided-review
git checkout 5446b5db79078de82c36ae3eadd1d318b1ac5e63
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
