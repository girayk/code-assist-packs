# box3lab/box3-local-engine

The scan reported no problems.

| | |
|---|---|
| Project | [box3lab/box3-local-engine](https://github.com/box3lab/box3-local-engine), "Standalone local-first voxel engine developer preview" |
| Commit | [`074fe30`](https://github.com/box3lab/box3-local-engine/tree/074fe3097c7888d56521120f04053d94ab9c6c0a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,757 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 37 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 36 | The rule does not concern this place or the installed version |
| **Total** | **37** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [box3lab__box3-local-engine.csv](box3lab__box3-local-engine.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 12.2.5 | 0 | 0 | 0 | 34 |
| `react` | 18.2.0, 19.2.1 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.2.0, 19.2.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **36** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 4 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 2 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 0 | 2 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next` 12.2.5 (rules cover 16.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x).
- **Version not found.** The lock file does not show a usable version of `@reduxjs/toolkit`, `ai`, `axios`, `ioredis`, `next`, `openapi-fetch`, `pg`, `pino`, `react`, `react-dom`, `redis`, `tailwindcss`, `vite`, `zod`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 224 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai-compatible`, `@ai-sdk/react`, `@ant-design/icons`, `@ant-design/v5-patch-for-react-19`, `@babel/core`, `@babel/plugin-transform-typescript`, `@babel/preset-react`, `@babel/preset-typescript`, `@babel/runtime`, `@figma-export/cli`, `@figma-export/output-components-as-svgr`, `@figma-export/output-components-as-svgstore`, `@figma-export/transform-svg-with-svgo`, `@figma-export/utils`, `@fingerprintjs/fingerprintjs`, `@formatjs/cli`, `@jest/globals`, `@mapbox/tiny-sdf`, `@monaco-editor/react`, `@openrouter/ai-sdk-provider`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-progress`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `@radix-ui/react-use-controllable-state`, `@rollup/plugin-babel`, `@rollup/plugin-commonjs`, `@rollup/plugin-eslint`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@rollup/plugin-swc`, `@rollup/plugin-typescript`, `@svgr/rollup`, `@svgr/webpack`, `@swc-node/register`, `@swc/core`, `@swc/types`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tweakpane/core`, `@types/bit-twiddle`, `@types/cookie`, `@types/debug`, `@types/dom-webcodecs`, `@types/fs-extra`, `@types/functional-red-black-tree`, `@types/ip`, `@types/js-cookie`, `@types/ndarray`, `@types/node`, `@types/parse`, `@types/pg`, `@types/ramda`, `@types/react`, `@types/react-dom`, `@types/react-redux`, `@types/save-pixels`, `@types/tape`, `@types/uuid`, `@types/validator`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@umijs/max`, `@webgpu/types`, `@xyflow/react`, `agora-access-token`, `agora-rtc-sdk-ng`, `ajv`, `angle-normals`, `antd`, `archiver`, `babel-plugin-formatjs`, `base64-js`, `better-sse`, `browserify`, `bs58`, `budo`, `bufferutil`, `chokidar`, `class-variance-authority`, `clsx`, `cmdk`, `content-type`, `cookie`, `copy-webpack-plugin`, `crypto`, `crypto-browserify`, `css-loader`, `debug`, `dotenv`, `electron`, `electron-builder`, `embla-carousel-react`, `es-toolkit`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-sonarjs`, `eventemitter3`, `events`, `ffmpeg-audio`, `filemanager-webpack-plugin`, `form-data`, `fs-extra`, `functional-red-black-tree`, `get-pixels`, `gl-matrix`, `glob`, `glslify`, `glslify-lint`, `glslify-loader`, `greedy-mesher`, `is-buffer`, `isolated-vm`, `jest`, `jest-html-reporters`, `js-cookie`, `js-yaml`, `jszip`, `limiter`, `lottie-web`, `lucide-react`, `mime`, `minimatch`, `minimist`, `monaco-editor`, `motion`, `mouse-wheel`, `mudb`, `nanoid`, `ndarray`, `ndarray-gradient`, `ndarray-linear-interpolate`, `ndarray-ops`, `ndarray-resample`, `next-images`, `next-themes`, `nyc`, `openapi-typescript`, `parse-bvh`, `penpal`, `pg-mem`, `pino-pretty`, `postcss`, `prettier`, `qrcode-generator`, `quickjs-emscripten`, `radix-ui`, `ramda`, `react-intl`, `react-markdown`, `react-portal`, `react-redux`, `react-resizable-panels`, `react-responsive-carousel`, `react-router-dom`, `react-syntax-highlighter`, `redis-mock`, `regl`, `rimraf`, `rollup`, `rollup-plugin-dts`, `rollup-plugin-node-externals`, `rollup-plugin-postcss`, `sass`, `sass-loader`, `save-pixels`, `shadcn`, `sharp`, `shiki`, `simplex-noise`, `sonner`, `sql.js`, `streamdown`, `style-inject`, `style-loader`, `swagger-ui-dist`, `tailwind-merge`, `tap`, `tape`, `tape-run`, `tar-stream`, `temp`, `tile-mip-map`, `tokenlens`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsify`, `tslib`, `tslint`, `tsx`, `tw-animate-css`, `tweakpane`, `typedoc`, `typedoc-gitlab-wiki-theme`, `typedoc-plugin-markdown`, `typedoc-plugin-missing-exports`, `typescript`, `use-stick-to-bottom`, `utf-8-validate`, `uuid`, `vm-browserify`, `webgpu-utils`, `webpack`, `webpack-bundle-analyzer`, `webpack-cli`, `webpackbar`, `webworkify`, `weixin-js-sdk`, `worker-plugin`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/box3lab/box3-local-engine.git
cd box3-local-engine
git checkout 074fe3097c7888d56521120f04053d94ab9c6c0a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
