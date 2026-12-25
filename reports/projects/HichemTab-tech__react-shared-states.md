# HichemTab-tech/react-shared-states

The scan reported no problems. 8 of the 121 checks stayed open.

| | |
|---|---|
| Project | [HichemTab-tech/react-shared-states](https://github.com/HichemTab-tech/react-shared-states), "Global state made as simple as useState, with zero config, built-in async caching, and automatic scoping." |
| Commit | [`fdc8e9f`](https://github.com/HichemTab-tech/react-shared-states/tree/fdc8e9f3865ee0f089db33d14714a17ddd48a89d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 20 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 121 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 86 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **121** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HichemTab-tech__react-shared-states.csv](HichemTab-tech__react-shared-states.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-013` | [src/hooks/use-shared-function.ts:82](https://github.com/HichemTab-tech/react-shared-states/blob/fdc8e9f3865ee0f089db33d14714a17ddd48a89d/src/hooks/use-shared-function.ts#L82) | Unresolved argument of react#useSyncExternalStore |
| 2 | `REACT-013` | [src/hooks/use-shared-state.ts:55](https://github.com/HichemTab-tech/react-shared-states/blob/fdc8e9f3865ee0f089db33d14714a17ddd48a89d/src/hooks/use-shared-state.ts#L55) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-013` | [src/hooks/use-shared-state.ts:116](https://github.com/HichemTab-tech/react-shared-states/blob/fdc8e9f3865ee0f089db33d14714a17ddd48a89d/src/hooks/use-shared-state.ts#L116) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-013` | [src/hooks/use-shared-subscription.ts:114](https://github.com/HichemTab-tech/react-shared-states/blob/fdc8e9f3865ee0f089db33d14714a17ddd48a89d/src/hooks/use-shared-subscription.ts#L114) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-014` | [src/hooks/use-shared-function.ts:82](https://github.com/HichemTab-tech/react-shared-states/blob/fdc8e9f3865ee0f089db33d14714a17ddd48a89d/src/hooks/use-shared-function.ts#L82) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-014` | [src/hooks/use-shared-state.ts:55](https://github.com/HichemTab-tech/react-shared-states/blob/fdc8e9f3865ee0f089db33d14714a17ddd48a89d/src/hooks/use-shared-state.ts#L55) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-014` | [src/hooks/use-shared-state.ts:116](https://github.com/HichemTab-tech/react-shared-states/blob/fdc8e9f3865ee0f089db33d14714a17ddd48a89d/src/hooks/use-shared-state.ts#L116) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-014` | [src/hooks/use-shared-subscription.ts:114](https://github.com/HichemTab-tech/react-shared-states/blob/fdc8e9f3865ee0f089db33d14714a17ddd48a89d/src/hooks/use-shared-subscription.ts#L114) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 48 | 0 | 16 |
| `react` | 19.2.4 | 0 | 29 | 8 | 0 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 8 | 0 | 4 |
| `vitest` | 4.1.0 | 0 | 0 | 0 | 7 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `vite` | 8.0.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **86** | **8** | **27** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 4 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 4 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 16 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 16 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 16 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 16 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.0 (rules cover 5.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@testing-library/dom`, `@types/node`, `@types/react`, `@types/react-dom`, `jsdom`, `react-fast-compare`, `typescript`, `vite-plugin-banner`, `vite-plugin-dts`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HichemTab-tech/react-shared-states.git
cd react-shared-states
git checkout fdc8e9f3865ee0f089db33d14714a17ddd48a89d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
