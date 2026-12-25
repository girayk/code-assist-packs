# nextgraph-org/nextgraph-rs

The scan reported no problems. 2 of the 98 checks stayed open.

| | |
|---|---|
| Project | [nextgraph-org/nextgraph-rs](https://github.com/nextgraph-org/nextgraph-rs) |
| Commit | [`f4ff277`](https://github.com/nextgraph-org/nextgraph-rs/tree/f4ff2774b31f0eeac1353ed1ec2fdad0bf4b0b47) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 303 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 98 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 50 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 46 | The rule does not concern this place or the installed version |
| **Total** | **98** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nextgraph-org__nextgraph-rs.csv](nextgraph-org__nextgraph-rs.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-018` | [sdk/js/orm/src/frontendAdapters/react/useShape.ts:118](https://github.com/nextgraph-org/nextgraph-rs/blob/f4ff2774b31f0eeac1353ed1ec2fdad0bf4b0b47/sdk/js/orm/src/frontendAdapters/react/useShape.ts#L118) | Unresolved argument of react#useMemo |
| 2 | `REACT-018` | [sdk/js/orm/src/frontendAdapters/react/useShape.ts:124](https://github.com/nextgraph-org/nextgraph-rs/blob/f4ff2774b31f0eeac1353ed1ec2fdad0bf4b0b47/sdk/js/orm/src/frontendAdapters/react/useShape.ts#L124) | Unresolved argument of react#useMemo |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.1.1, 19.2.3, 19.2.7 | 0 | 42 | 2 | 0 |
| `@vitejs/plugin-react` | 4.7.0, 5.1.2 | 0 | 0 | 0 | 30 |
| `tailwindcss` | 3.4.17, 3.4.18, 4.3.1 | 0 | 0 | 0 | 7 |
| `react-dom` | 19.1.1, 19.2.3, 19.2.7 | 0 | 5 | 0 | 0 |
| `astro` | 5.14.4 | 0 | 0 | 0 | 4 |
| `vitest` | 3.2.4, 4.1.11 | 0 | 0 | 0 | 3 |
| `svelte` | 3.59.2, 5.39.12, 5.39.13, 5.56.3 | 0 | 2 | 0 | 0 |
| `vite` | 4.2.1, 4.5.13, 4.5.14, 6.3.6 and 4 more | 0 | 0 | 0 | 2 |
| `vue` | 3.5.19, 3.5.38 | 0 | 1 | 0 | 0 |
| `@testing-library/react` | 14.3.1 | 0 | 0 | 0 | 0 |
| `react-router` | 7.18.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **50** | **2** | **46** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 0 | 0 | 2 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 2 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 5 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`TAILWIND-003`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) | 0 | 0 | 0 | 7 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 5 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 3 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/react` 14.3.1 (rules cover 16.x), `@vitejs/plugin-react` 4.7.0, 5.1.2 (rules cover 6.x), `astro` 5.14.4 (rules cover 7.x), `react-router` 7.18.0 (rules cover 8.x), `svelte` 3.59.2 (rules cover 5.x), `tailwindcss` 3.4.17, 3.4.18 (rules cover 4.x), `vite` 4.2.1, 4.5.13, 4.5.14, 6.3.6 (rules cover 8.x), `vitest` 3.2.4, 4.1.11 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `astro`, `react`, `react-dom`, `react-router`, `svelte`, `tailwindcss`, `vite`, `vue`, so their rules did not run.
- **Not checked:** `app/shell` (app/shell/package-lock.json cannot be read).
- **No rule pack.** 106 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ark-ui/react`, `@ark-ui/svelte`, `@astrojs/react`, `@astrojs/solid-js`, `@astrojs/svelte`, `@astrojs/vue`, `@babel/core`, `@babel/preset-env`, `@blocknote/core`, `@blocknote/mantine`, `@blocknote/react`, `@eslint/js`, `@hazycora/vite-plugin-svelte-svg`, `@ironcalc/workbook`, `@ldo/cli`, `@ldo/connected`, `@ldo/connected-nextgraph`, `@ldo/ldo`, `@ldo/rdf-utils`, `@ldo/react`, `@ldo/traverser-shexj`, `@ldo/type-traverser`, `@mantine/core`, `@mantine/hooks`, `@mantine/utils`, `@ng-org/single-spa-vue`, `@playwright/test`, `@rdfjs/data-model`, `@rdfjs/types`, `@shexjs/parser`, `@svelte-router/core`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-barcode-scanner`, `@tauri-apps/plugin-opener`, `@tsconfig/svelte`, `@types/child-process-promise`, `@types/ejs`, `@types/fs-extra`, `@types/jsonld`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/shexj`, `@vitest/coverage-v8`, `@wjfe/single-spa-svelte`, `alien-signals`, `async-proxy`, `autoprefixer`, `cjs-module-lexer`, `commander`, `cross-env`, `cross-fetch`, `daisyui`, `dom-element-getter-helpers`, `dts-dom`, `ejs`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fast-deep-equal`, `flowbite`, `flowbite-svelte`, `fs-extra`, `globals`, `html5-qrcode`, `install`, `jsonld2graphobject`, `loading-cli`, `node-gzip`, `npm`, `postcss`, `postcss-load-config`, `prettier`, `prettier-eslint`, `prettier-plugin-svelte`, `private-ip`, `rimraf`, `shx`, `single-spa`, `single-spa-react`, `solid-devtools`, `solid-js`, `start-server-and-test`, `svelte-check`, `svelte-heros-v2`, `svelte-i18n`, `svelte-preprocess`, `svelte-spa-router`, `svelte-time`, `typedoc`, `typedoc-plugin-markdown`, `typescript`, `typescript-eslint`, `vite-import-maps`, `vite-plugin-dts`, `vite-plugin-single-spa`, `vite-plugin-singlefile`, `vite-plugin-svelte-svg`, `vite-plugin-top-level-await`, `vite-plugin-wasm`, `whatwg-fetch`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nextgraph-org/nextgraph-rs.git
cd nextgraph-rs
git checkout f4ff2774b31f0eeac1353ed1ec2fdad0bf4b0b47
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
