# inker/draw

The scan reported no problems. 9 of the 261 checks stayed open.

| | |
|---|---|
| Project | [inker/draw](https://github.com/inker/draw), "A Champions League draw simulator" |
| Commit | [`3487a52`](https://github.com/inker/draw/tree/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 215 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 261 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 252 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **261** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [inker__draw.csv](inker__draw.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/utils/saveScreenshot.ts:31](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/utils/saveScreenshot.ts#L31) | Unresolved argument of date-fns#format |
| 2 | `REACT-007` | [src/App.tsx:9](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/App.tsx#L9) | Unresolved argument of react#lazy |
| 3 | `REACT-009` | [src/routes/Routing.tsx:32](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/routes/Routing.tsx#L32) | A condition decides whether react#startTransition runs |
| 4 | `REACT-018` | [src/utils/hooks/useDidUpdate.ts:7](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/utils/hooks/useDidUpdate.ts#L7) | Unresolved argument of react#useEffect |
| 5 | `TQ-ROUTER-004` | [src/routes/router.ts:103](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/routes/router.ts#L103) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 6 | `TQ-ROUTER-005` | [src/routes/AppRouter.tsx:25](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/routes/AppRouter.tsx#L25) | Cannot verify @tanstack/react-router#RouterProvider router |
| 7 | `TQ-ROUTER-008` | [src/routes/router.ts:69](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/routes/router.ts#L69) | A condition decides whether @tanstack/react-router#redirect runs |
| 8 | `TQ-ROUTER-018` | [src/routes/router.ts:103](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/routes/router.ts#L103) | Cannot verify @tanstack/react-router#createRouter parseSearch, stringifySearch |
| 9 | `TQ-ROUTER-021` | [src/routes/router.ts:109](https://github.com/inker/draw/blob/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe/src/routes/router.ts#L109) | Unresolved argument of @tanstack/react-router#stringifySearchWith |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 237 | 3 | 0 |
| `@tanstack/react-router` | 1.170.45 | 0 | 13 | 5 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 1 | 0 |
| `vitest` | 5.0.5 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **252** | **9** | **0** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 62 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 44 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 24 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 107 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-021`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/searchParams.ts#L16-L26) | 0 | 1 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vitest`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource/ubuntu`, `@fontsource/ubuntu-condensed`, `@inker/eslint-config`, `@inker/eslint-config-typescript`, `@rspack/cli`, `@rspack/core`, `@rspack/dev-server`, `@rspack/plugin-react-refresh`, `@tanstack/history`, `@types/dom-to-image`, `@types/file-saver`, `@types/lodash`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/webpack-env`, `@vitest/eslint-plugin`, `bowser`, `clsx`, `delay.js`, `dom-to-image`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-rspack-plugin`, `file-saver`, `flag-icons`, `html-tags`, `husky`, `i18n-iso-countries`, `jotai`, `lint-staged`, `lodash`, `lodash-es`, `memoize-one`, `normalize.css`, `npm-run-all2`, `p-limit`, `p-memoize`, `prettier`, `react-github-btn`, `react-refresh`, `stylelint`, `stylelint-config-standard`, `stylelint-order`, `ts-checker-rspack-plugin`, `typescript`, `webpack-bundle-analyzer`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/inker/draw.git
cd draw
git checkout 3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
