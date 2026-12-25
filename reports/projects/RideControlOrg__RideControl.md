# RideControlOrg/RideControl

The scan reported no problems. 18 of the 637 checks stayed open.

| | |
|---|---|
| Project | [RideControlOrg/RideControl](https://github.com/RideControlOrg/RideControl) |
| Commit | [`a7c1ac3`](https://github.com/RideControlOrg/RideControl/tree/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 238 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 637 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 618 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **637** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [RideControlOrg__RideControl.csv](RideControlOrg__RideControl.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-FORM-015` | [src/components/profile-panel.tsx:599](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/components/profile-panel.tsx#L599) | Unresolved argument of @tanstack/react-form#useForm |
| 2 | `TQ-FORM-016` | [src/components/profile-panel.tsx:493](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/components/profile-panel.tsx#L493) | A condition decides whether @tanstack/react-form#useForm runs |
| 3 | `TQ-FORM-016` | [src/components/profile-panel.tsx:616](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/components/profile-panel.tsx#L616) | A condition decides whether @tanstack/react-form#useForm runs |
| 4 | `TQ-ROUTER-001` | [src/router.ts:51](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L51) | Unresolved argument of @tanstack/react-router#createRoute |
| 5 | `TQ-ROUTER-001` | [src/router.ts:52](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L52) | Unresolved argument of @tanstack/react-router#createRoute |
| 6 | `TQ-ROUTER-001` | [src/router.ts:53](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L53) | Unresolved argument of @tanstack/react-router#createRoute |
| 7 | `TQ-ROUTER-001` | [src/router.ts:58](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L58) | Unresolved argument of @tanstack/react-router#createRoute |
| 8 | `TQ-ROUTER-001` | [src/router.ts:59](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L59) | Unresolved argument of @tanstack/react-router#createRoute |
| 9 | `TQ-ROUTER-001` | [src/router.ts:60](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L60) | Unresolved argument of @tanstack/react-router#createRoute |
| 10 | `TQ-ROUTER-001` | [src/router.ts:61](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L61) | Unresolved argument of @tanstack/react-router#createRoute |
| 11 | `TQ-ROUTER-001` | [src/router.ts:62](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L62) | Unresolved argument of @tanstack/react-router#createRoute |
| 12 | `TQ-ROUTER-001` | [src/router.ts:63](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L63) | Unresolved argument of @tanstack/react-router#createRoute |
| 13 | `TQ-ROUTER-001` | [src/router.ts:64](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L64) | Unresolved argument of @tanstack/react-router#createRoute |
| 14 | `TQ-ROUTER-001` | [src/router.ts:68](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L68) | Unresolved argument of @tanstack/react-router#createRoute |
| 15 | `TQ-ROUTER-001` | [src/router.ts:73](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L73) | Unresolved argument of @tanstack/react-router#createRoute |
| 16 | `TQ-ROUTER-004` | [src/router.ts:86](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/router.ts#L86) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 17 | `TQ-ROUTER-005` | [src/main.tsx:15](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/src/main.tsx#L15) | Cannot verify @tanstack/react-router#RouterProvider router |
| 18 | `TQ-ROUTER-005` | [tests/components.test.tsx:72](https://github.com/RideControlOrg/RideControl/blob/a7c1ac3cd6c637d233ac7d127b96d435f95f2f64/tests/components.test.tsx#L72) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 439 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 112 | 0 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 44 | 15 | 0 |
| `@tanstack/react-form` | 1.33.5 | 0 | 17 | 3 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **618** | **18** | **1** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 94 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 48 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 286 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 4 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 4 | 0 | 0 |
| [`TQ-FORM-015`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L2799-L2834) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 9 | 2 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 1 | 12 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 13 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 13 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 13 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 23 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 75 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@cloudflare/vite-plugin`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@garmin/fitsdk`, `@tailwindcss/language-server`, `@tailwindcss/vite`, `@tanstack/charts`, `@tanstack/react-store`, `@tanstack/react-virtual`, `@types/bun`, `@types/d3-scale`, `@types/leaflet`, `@types/react`, `@types/react-dom`, `@types/web-bluetooth`, `@xmldom/xmldom`, `cf`, `d3-scale`, `fake-indexeddb`, `fflate`, `leaflet`, `typescript`, `ultracite`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RideControlOrg/RideControl.git
cd RideControl
git checkout a7c1ac3cd6c637d233ac7d127b96d435f95f2f64
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
