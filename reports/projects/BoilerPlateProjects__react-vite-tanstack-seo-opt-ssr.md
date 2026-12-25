# BoilerPlateProjects/react-vite-tanstack-seo-opt-ssr

The scan reported no problems. 1 of the 9 checks stayed open.

| | |
|---|---|
| Project | [BoilerPlateProjects/react-vite-tanstack-seo-opt-ssr](https://github.com/BoilerPlateProjects/react-vite-tanstack-seo-opt-ssr) |
| Commit | [`d28bfdf`](https://github.com/BoilerPlateProjects/react-vite-tanstack-seo-opt-ssr/tree/d28bfdf07b311a6794bfb26577108e2d481d704f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **9** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BoilerPlateProjects__react-vite-tanstack-seo-opt-ssr.csv](BoilerPlateProjects__react-vite-tanstack-seo-opt-ssr.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-ROUTER-004` | [src/router.ts:8](https://github.com/BoilerPlateProjects/react-vite-tanstack-seo-opt-ssr/blob/d28bfdf07b311a6794bfb26577108e2d481d704f/src/router.ts#L8) | Cannot verify @tanstack/react-router#createRouter routeTree |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-router` | 1.31.28 | 0 | 3 | 1 | 0 |
| `express` | 4.19.2 | 0 | 0 | 0 | 4 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `react` | 18.3.1 | 0 | 0 | 0 | 0 |
| `vite` | 5.2.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **1** | **5** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 0 | 1 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.19.2 (rules cover 5.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vite` 5.2.11 (rules cover 8.x).
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tanstack/router-devtools`, `@tanstack/router-vite-plugin`, `@tanstack/start`, `@trivago/prettier-plugin-sort-imports`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react-swc`, `compression`, `cross-env`, `prettier`, `prettier-plugin-packagejson`, `sirv`, `superjson`, `typescript`, `vite-node`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BoilerPlateProjects/react-vite-tanstack-seo-opt-ssr.git
cd react-vite-tanstack-seo-opt-ssr
git checkout d28bfdf07b311a6794bfb26577108e2d481d704f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
