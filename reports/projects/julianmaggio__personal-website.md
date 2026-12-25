# julianmaggio/personal-website

The scan reported no problems. 12 of the 74 checks stayed open.

| | |
|---|---|
| Project | [julianmaggio/personal-website](https://github.com/julianmaggio/personal-website) |
| Commit | [`8546b05`](https://github.com/julianmaggio/personal-website/tree/8546b051cab3b77e82e9ead80785af16a87fcc17) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 61 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 74 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 44 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **74** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [julianmaggio__personal-website.csv](julianmaggio__personal-website.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [core/client/router-core.ts:163](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/router-core.ts#L163) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [core/client/router-core.ts:164](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/router-core.ts#L164) | A condition decides whether react#createElement runs |
| 3 | `REACT-001` | [src/app/notes/\_notes.ts:126](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/src/app/notes/_notes.ts#L126) | A condition decides whether react#createElement runs |
| 4 | `REACT-001` | [src/app/notes/\_notes.ts:129](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/src/app/notes/_notes.ts#L129) | A condition decides whether react#createElement runs |
| 5 | `REACT-013` | [core/client/snag.ts:489](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/snag.ts#L489) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-014` | [core/client/snag.ts:489](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/snag.ts#L489) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-DOM-001` | [core/client/entry.tsx:53](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/entry.tsx#L53) | A condition decides whether react-dom/client#createRoot runs |
| 8 | `REACT-DOM-002` | [core/client/entry.tsx:51](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/entry.tsx#L51) | A condition decides whether react-dom/client#hydrateRoot runs |
| 9 | `REACT-ROUTER-005` | [core/client/router.ts:40](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/router.ts#L40) | Unresolved argument of react-router#createBrowserRouter |
| 10 | `REACT-ROUTER-006` | [core/client/entry-server.ts:63](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/entry-server.ts#L63) | Unresolved argument of react-router#createStaticHandler |
| 11 | `REACT-ROUTER-007` | [core/client/entry-server.ts:71](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/entry-server.ts#L71) | Unresolved argument of react-router#createStaticRouter |
| 12 | `REACT-ROUTER-010` | [core/client/entry.tsx:45](https://github.com/julianmaggio/personal-website/blob/8546b051cab3b77e82e9ead80785af16a87fcc17/core/client/entry.tsx#L45) | Cannot verify react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 34 | 6 | 0 |
| `elysia` | 1.4.29 | 0 | 0 | 0 | 14 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 8 | 0 | 4 |
| `react-router` | 8.5.3 | 0 | 2 | 4 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 2 | 0 |
| `vite` | 8.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **44** | **12** | **18** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 14 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 9 | 4 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-006`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-007`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L392) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysia/openapi`, `@elysiajs/cors`, `@elysiajs/eden`, `@fontsource/libre-baskerville`, `@mdx-js/rollup`, `@resvg/resvg-wasm`, `@shikijs/rehype`, `@types/bun`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/speed-insights`, `oxfmt`, `oxlint`, `remark-frontmatter`, `remark-gfm`, `remark-mdx-frontmatter`, `sass`, `satori`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/julianmaggio/personal-website.git
cd personal-website
git checkout 8546b051cab3b77e82e9ead80785af16a87fcc17
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
