# catyugu/mini-harness

The scan reported no problems. 18 of the 214 checks stayed open.

| | |
|---|---|
| Project | [catyugu/mini-harness](https://github.com/catyugu/mini-harness), "A minimal, plugin-first Cordis harness with a native agent kernel" |
| Commit | [`d298f4d`](https://github.com/catyugu/mini-harness/tree/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 568 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 214 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 193 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **214** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [catyugu__mini-harness.csv](catyugu__mini-harness.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [packages/client/ui-slots/src/browser/slot.tsx:103](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/slot.tsx#L103) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [packages/client/ui-slots/src/browser/slot.tsx:118](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/slot.tsx#L118) | A condition decides whether react#createElement runs |
| 3 | `REACT-002` | [packages/client/ui-primitives/src/browser/tooltip.tsx:99](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-primitives/src/browser/tooltip.tsx#L99) | Unresolved argument of react#cloneElement |
| 4 | `REACT-005` | [packages/client/ui-primitives/src/browser/text-shimmer.tsx:14](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-primitives/src/browser/text-shimmer.tsx#L14) | Unresolved argument of react#useContext |
| 5 | `REACT-005` | [packages/client/ui-primitives/src/browser/text-shimmer.tsx:32](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-primitives/src/browser/text-shimmer.tsx#L32) | Unresolved argument of react#useContext |
| 6 | `REACT-013` | [packages/attachments/attachment-input/src/browser.tsx:86](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/attachments/attachment-input/src/browser.tsx#L86) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-013` | [packages/client/ui-slots/src/browser/slot.tsx:175](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/slot.tsx#L175) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-013` | [packages/client/ui-slots/src/browser/slot.tsx:304](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/slot.tsx#L304) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-013` | [packages/client/ui-slots/src/browser/slot.tsx:361](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/slot.tsx#L361) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [packages/client/ui-slots/src/browser/sources.ts:35](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/sources.ts#L35) | A condition decides whether react#useSyncExternalStore runs |
| 11 | `REACT-014` | [packages/client/ui-slots/src/browser/slot.tsx:175](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/slot.tsx#L175) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-014` | [packages/client/ui-slots/src/browser/slot.tsx:304](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/slot.tsx#L304) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-014` | [packages/client/ui-slots/src/browser/slot.tsx:361](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/slot.tsx#L361) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-014` | [packages/client/ui-slots/src/browser/sources.ts:35](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/sources.ts#L35) | A condition decides whether react#useSyncExternalStore runs |
| 15 | `REACT-016` | [packages/conversation/conversation-view/src/browser/conversation/history.tsx:379](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/conversation/conversation-view/src/browser/conversation/history.tsx#L379) | Unresolved argument of react#useLayoutEffect |
| 16 | `REACT-017` | [packages/client/ui-slots/src/browser/sources.ts:25](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/sources.ts#L25) | A condition decides whether react#useMemo runs |
| 17 | `REACT-018` | [packages/client/ui-slots/src/browser/composition.ts:28](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/composition.ts#L28) | Unresolved argument of react#useMemo |
| 18 | `REACT-018` | [packages/client/ui-slots/src/browser/sources.ts:25](https://github.com/catyugu/mini-harness/blob/d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323/packages/client/ui-slots/src/browser/sources.ts#L25) | A condition decides whether react#useMemo runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 192 | 18 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 3 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **193** | **18** | **3** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 5 | 2 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 2 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 5 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 4 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 53 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 27 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 88 | 2 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.8 (rules cover 8.x).
- **Version not found.** The lock file does not show a usable version of `react`, `vite`, so their rules did not run.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/commands`, `@codemirror/state`, `@codemirror/view`, `@earendil-works/pi-ai`, `@lydell/node-pty`, `@playwright/test`, `@standard-schema/spec`, `@types/node`, `@types/react`, `@types/react-dom`, `@xterm/headless`, `ignore`, `katex`, `koffi`, `marked`, `prettier`, `re2-wasm`, `typebox`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/catyugu/mini-harness.git
cd mini-harness
git checkout d298f4d7df8dbf4fffe18b4e3db1b66a1f3ec323
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
