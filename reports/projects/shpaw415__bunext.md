# shpaw415/bunext

The scan reported no problems. 6 of the 90 checks stayed open.

| | |
|---|---|
| Project | [shpaw415/bunext](https://github.com/shpaw415/bunext) |
| Commit | [`5e567ec`](https://github.com/shpaw415/bunext/tree/5e567ecbdf575c8df8c8800be9ad4770b7430354) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 132 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 90 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 84 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **90** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [shpaw415__bunext.csv](shpaw415__bunext.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [features/components/index.tsx:32](https://github.com/shpaw415/bunext/blob/5e567ecbdf575c8df8c8800be9ad4770b7430354/features/components/index.tsx#L32) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [features/components/index.tsx:45](https://github.com/shpaw415/bunext/blob/5e567ecbdf575c8df8c8800be9ad4770b7430354/features/components/index.tsx#L45) | A condition decides whether react#createElement runs |
| 3 | `REACT-009` | [internal/router/index.tsx:191](https://github.com/shpaw415/bunext/blob/5e567ecbdf575c8df8c8800be9ad4770b7430354/internal/router/index.tsx#L191) | A condition decides whether react#startTransition runs |
| 4 | `REACT-014` | [internal/router/index.tsx:383](https://github.com/shpaw415/bunext/blob/5e567ecbdf575c8df8c8800be9ad4770b7430354/internal/router/index.tsx#L383) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-016` | [internal/router/index.tsx:71](https://github.com/shpaw415/bunext/blob/5e567ecbdf575c8df8c8800be9ad4770b7430354/internal/router/index.tsx#L71) | Unresolved argument of react#useEffect |
| 6 | `REACT-DOM-017` | [internal/router/index.tsx:134](https://github.com/shpaw415/bunext/blob/5e567ecbdf575c8df8c8800be9ad4770b7430354/internal/router/index.tsx#L134) | Unresolved argument of react-dom#preloadModule |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.1.0 | 0 | 82 | 5 | 0 |
| `react-dom` | 19.1.0 | 0 | 2 | 1 | 0 |
| `tailwindcss` | 4.1.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **84** | **6** | **0** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 0 | 1 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 18 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 41 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-017`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L178) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-023`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L177) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base2/pretty-print-object`, `@bunpmjs/json-webtoken`, `@svgr/core`, `@svgr/plugin-jsx`, `@svgr/plugin-svgo`, `@tailwindcss/cli`, `@tailwindcss/postcss`, `@types/bun`, `@types/react`, `@types/react-dom`, `@types/web`, `bun-types`, `cssjson`, `is-plain-object`, `json-beautify`, `next-json`, `react-is`, `sharp`, `tailwind-bunext-plugin`, `typed-css-modules`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/shpaw415/bunext.git
cd bunext
git checkout 5e567ecbdf575c8df8c8800be9ad4770b7430354
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
