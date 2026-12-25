# Avinash-1994/lunx

The scan reported no problems. 2 of the 134 checks stayed open.

| | |
|---|---|
| Project | [Avinash-1994/lunx](https://github.com/Avinash-1994/lunx), "⚡ Lunx — a fast build tool for web apps on Rolldown and Oxc: dev server with instant HMR, production builds, module federation and library mode for React, Vue, Svelte, Solid, Angular, Qwik and the met" |
| Commit | [`1b6089f`](https://github.com/Avinash-1994/lunx/tree/1b6089f43aa7587b7e73a1c479cf39e70880df61) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,240 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 134 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 132 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **134** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Avinash-1994__lunx.csv](Avinash-1994__lunx.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PLAYWRIGHT-005` | [scripts/browser-matrix.mjs:589](https://github.com/Avinash-1994/lunx/blob/1b6089f43aa7587b7e73a1c479cf39e70880df61/scripts/browser-matrix.mjs#L589) | A condition decides whether playwright#chromium.launch.newPage runs |
| 2 | `REACT-DOM-001` | [benchmarks/fixtures/small-app/src/main.jsx:24](https://github.com/Avinash-1994/lunx/blob/1b6089f43aa7587b7e73a1c479cf39e70880df61/benchmarks/fixtures/small-app/src/main.jsx#L24) | A condition decides whether react-dom/client#createRoot runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.3.5 | 0 | 90 | 0 | 0 |
| `playwright` | 1.58.2 | 0 | 36 | 1 | 0 |
| `react` | 19.2.3 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 1 | 1 | 0 |
| `svelte` | 5.55.5 | 0 | 1 | 0 | 0 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.26 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **132** | **2** | **0** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 4 | 1 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 8 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 9 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 14 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 1 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 61 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 5.4.21 (rules cover 8.x).
- **No matching code.** The rules for `vue` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `@tanstack/react-query`, `@trpc/server`, `@vitejs/plugin-react`, `astro`, `axios`, `date-fns`, `next`, `nuxt`, `react`, `react-dom`, `react-router`, `rxjs`, `svelte`, `vite`, `vue`, `zustand`, so their rules did not run.
- **Compiled files.** 3 bundled or binary files were left out.
- **No rule pack.** 113 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@analogjs/router`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@babel/core`, `@babel/plugin-transform-modules-commonjs`, `@babel/preset-react`, `@babel/preset-typescript`, `@docusaurus/core`, `@docusaurus/preset-classic`, `@marko/run`, `@napi-rs/cli`, `@napi-rs/triples`, `@playwright/test`, `@preact/signals`, `@react-router/dev`, `@react-router/node`, `@redwoodjs/core`, `@redwoodjs/router`, `@remix-run/node`, `@remix-run/react`, `@rspack/cli`, `@rspack/core`, `@stencil/core`, `@swc/core`, `@tanstack/react-start`, `@tanstack/start`, `@tauri-apps/api`, `@types/babel__core`, `@types/better-sqlite3`, `@types/http-proxy`, `@types/ink`, `@types/jest`, `@types/js-yaml`, `@types/jsdom`, `@types/mithril`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/selfsigned`, `@types/three`, `@types/vscode`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitejs/plugin-vue`, `@vue/compiler-sfc`, `@vue/server-renderer`, `acorn`, `alpinejs`, `autocannon`, `axe-core`, `babel-loader`, `babel-preset-solid`, `better-sqlite3`, `chokidar`, `concurrently`, `core-js`, `cross-env`, `dotenv`, `electron`, `esbuild`, `esbuild-svelte`, `eslint`, `fast-check`, `framer-motion`, `gatsby`, `html-webpack-plugin`, `http-proxy`, `jest`, `js-yaml`, `jsdom`, `kleur`, `lightningcss`, `lit`, `lodash-es`, `lunx`, `marked`, `marko`, `mithril`, `node-fetch`, `pinia`, `pixelmatch`, `pngjs`, `preact`, `puppeteer`, `react-refresh`, `react-router-dom`, `rimraf`, `rolldown`, `rollup`, `selfsigned`, `solid-js`, `svelte-preprocess`, `three`, `ts-jest`, `ts-node`, `tslib`, `tsx`, `typescript`, `vitepress`, `vscode-languageclient`, `vue-router`, `waku`, `webpack`, `webpack-cli`, `ws`, `yargs`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Avinash-1994/lunx.git
cd lunx
git checkout 1b6089f43aa7587b7e73a1c479cf39e70880df61
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
