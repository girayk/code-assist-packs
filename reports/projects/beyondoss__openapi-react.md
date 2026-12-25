# beyondoss/openapi-react

The scan reported no problems. 6 of the 68 checks stayed open.

| | |
|---|---|
| Project | [beyondoss/openapi-react](https://github.com/beyondoss/openapi-react), "Suspenseful React hooks for openapi-fetch." |
| Commit | [`cb76a2f`](https://github.com/beyondoss/openapi-react/tree/cb76a2ff1e0541f0b17bdc7c6b55e510ed8edc0c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 13 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 68 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 38 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 24 | The rule does not concern this place or the installed version |
| **Total** | **68** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [beyondoss__openapi-react.csv](beyondoss__openapi-react.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-FETCH-005` | [src/client.ts:67](https://github.com/beyondoss/openapi-react/blob/cb76a2ff1e0541f0b17bdc7c6b55e510ed8edc0c/src/client.ts#L67) | Cannot verify openapi-fetch#default fetch |
| 2 | `OPENAPI-FETCH-006` | [src/client.ts:67](https://github.com/beyondoss/openapi-react/blob/cb76a2ff1e0541f0b17bdc7c6b55e510ed8edc0c/src/client.ts#L67) | Cannot verify openapi-fetch#default bodySerializer |
| 3 | `OPENAPI-FETCH-007` | [src/client.ts:67](https://github.com/beyondoss/openapi-react/blob/cb76a2ff1e0541f0b17bdc7c6b55e510ed8edc0c/src/client.ts#L67) | Cannot verify openapi-fetch#default querySerializer |
| 4 | `REACT-006` | [src/client.ts:625](https://github.com/beyondoss/openapi-react/blob/cb76a2ff1e0541f0b17bdc7c6b55e510ed8edc0c/src/client.ts#L625) | A condition decides whether react#default.use runs |
| 5 | `REACT-013` | [src/client.ts:581](https://github.com/beyondoss/openapi-react/blob/cb76a2ff1e0541f0b17bdc7c6b55e510ed8edc0c/src/client.ts#L581) | Unresolved argument of react#default.useSyncExternalStore |
| 6 | `REACT-014` | [src/client.ts:581](https://github.com/beyondoss/openapi-react/blob/cb76a2ff1e0541f0b17bdc7c6b55e510ed8edc0c/src/client.ts#L581) | Unresolved argument of react#default.useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.6 | 0 | 20 | 3 | 0 |
| `vitest` | 4.1.5 | 0 | 0 | 0 | 22 |
| `@testing-library/react` | 16.3.2 | 0 | 15 | 0 | 2 |
| `openapi-fetch` | 0.17.0 | 0 | 3 | 3 | 0 |
| `react-dom` | 19.2.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **38** | **6** | **24** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-002`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L639-L641) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 0 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 3 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 4 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 4 | 0 | 0 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 0 | 2 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 21 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.5 (rules cover 5.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@testing-library/dom`, `@types/node`, `@types/react`, `jsdom`, `openapi-typescript`, `tsdown`, `type-fest`, `typescript`, `unrun`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/beyondoss/openapi-react.git
cd openapi-react
git checkout cb76a2ff1e0541f0b17bdc7c6b55e510ed8edc0c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
