# shakacode/react_on_rails_rsc

The scan reported no problems. 15 of the 96 checks stayed open.

| | |
|---|---|
| Project | [shakacode/react_on_rails_rsc](https://github.com/shakacode/react_on_rails_rsc), "React Server Components support for react_on_rails Ruby gem" |
| Commit | [`fe7ce79`](https://github.com/shakacode/react_on_rails_rsc/tree/fe7ce790ed76e68f01faf29de66cbb3edde01921) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 311 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 96 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 81 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **96** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [shakacode__react_on_rails_rsc.csv](shakacode__react_on_rails_rsc.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-DOM-013` | [src/resource-hints.ts:41](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L41) | Unresolved argument of react-dom#prefetchDNS |
| 2 | `REACT-DOM-014` | [src/resource-hints.ts:45](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L45) | Unresolved argument of react-dom#preconnect |
| 3 | `REACT-DOM-015` | [src/resource-hints.ts:49](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L49) | Unresolved argument of react-dom#preload |
| 4 | `REACT-DOM-015` | [src/resource-hints.ts:53](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L53) | Unresolved argument of react-dom#preload |
| 5 | `REACT-DOM-015` | [src/resource-hints.ts:65](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L65) | Unresolved argument of react-dom#preload |
| 6 | `REACT-DOM-015` | [src/resource-hints.ts:73](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L73) | Unresolved argument of react-dom#preload |
| 7 | `REACT-DOM-015` | [src/resource-hints.ts:81](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L81) | Unresolved argument of react-dom#preload |
| 8 | `REACT-DOM-016` | [src/resource-hints.ts:49](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L49) | Unresolved argument of react-dom#preload |
| 9 | `REACT-DOM-018` | [src/flight-stylesheet-hints.ts:29](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/flight-stylesheet-hints.ts#L29) | A condition decides whether react-dom#preinit runs |
| 10 | `REACT-DOM-018` | [src/resource-hints.ts:57](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L57) | Unresolved argument of react-dom#preinit |
| 11 | `REACT-DOM-018` | [src/resource-hints.ts:69](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L69) | Unresolved argument of react-dom#preinit |
| 12 | `REACT-DOM-019` | [src/flight-stylesheet-hints.ts:29](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/flight-stylesheet-hints.ts#L29) | A condition decides whether react-dom#preinit runs |
| 13 | `REACT-DOM-022` | [src/resource-hints.ts:45](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L45) | Unresolved argument of react-dom#preconnect |
| 14 | `REACT-DOM-025` | [src/resource-hints.ts:49](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/resource-hints.ts#L49) | Cannot verify react-dom#preload as |
| 15 | `REACT-DOM-026` | [src/flight-stylesheet-hints.ts:29](https://github.com/shakacode/react_on_rails_rsc/blob/fe7ce790ed76e68f01faf29de66cbb3edde01921/src/flight-stylesheet-hints.ts#L29) | A condition decides whether react-dom#preinit runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 68 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 13 | 15 | 0 |
| **Total** | | **0** | **81** | **15** | **0** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 57 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-013`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L24-L31) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-014`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L75) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 5 | 0 |
| [`REACT-DOM-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 4 | 1 | 0 |
| [`REACT-DOM-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230) | 0 | 0 | 3 | 0 |
| [`REACT-DOM-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230) | 0 | 2 | 1 | 0 |
| [`REACT-DOM-022`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-025`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L96-L113) | 0 | 4 | 1 | 0 |
| [`REACT-DOM-026`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L217-L228) | 0 | 2 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@babel/parser`, `@rspack/core`, `@tsconfig/node14`, `@types/jest`, `@types/react`, `@types/react-dom`, `acorn-loose`, `chalk`, `css-loader`, `fast-glob`, `jest`, `mini-css-extract-plugin`, `minimist`, `neo-async`, `publint`, `react-server-dom-webpack`, `release-it`, `semver`, `ts-jest`, `typescript`, `webpack`, `webpack-sources`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/shakacode/react_on_rails_rsc.git
cd react_on_rails_rsc
git checkout fe7ce790ed76e68f01faf29de66cbb3edde01921
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
