# doocs/md

The scan reported no problems. 12 of the 171 checks stayed open.

| | |
|---|---|
| Project | [doocs/md](https://github.com/doocs/md), "WeChat Markdown Editor \| 一款高度简洁的微信 Markdown 编辑器：支持 Markdown 语法、自定义主题样式、内容管理、多图床、AI 助手等特性" |
| Commit | [`f448980`](https://github.com/doocs/md/tree/f448980426b3c78935e4e3d34769a89267c2fdaf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 587 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 171 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 153 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **171** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [doocs__md.csv](doocs__md.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [packages/md-cli/server.js:48](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/packages/md-cli/server.js#L48) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-022` | [packages/md-cli/server.js:50](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/packages/md-cli/server.js#L50) | Unresolved argument of express#default |
| 3 | `HONO-016` | [apps/api/src/auth.ts:67](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/api/src/auth.ts#L67) | Cannot verify hono/cookie#setCookie partitioned |
| 4 | `HONO-016` | [apps/api/src/auth.ts:71](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/api/src/auth.ts#L71) | Cannot verify hono/cookie#setCookie partitioned |
| 5 | `HONO-016` | [apps/api/src/share.ts:175](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/api/src/share.ts#L175) | Cannot verify hono/cookie#setCookie partitioned |
| 6 | `VITE-007` | [apps/web/vite.config.ts:135](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/web/vite.config.ts#L135) | Unresolved argument of vite#loadEnv |
| 7 | `VITE-007` | [apps/web/wxt.config.ts:25](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/web/wxt.config.ts#L25) | Unresolved argument of vite#loadEnv |
| 8 | `VUE-005` | [apps/web/src/bootstrap.ts:41](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/web/src/bootstrap.ts#L41) | Unresolved argument of vue#createApp |
| 9 | `VUE-005` | [apps/web/src/entrypoints/popup/popup.ts:12](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/web/src/entrypoints/popup/popup.ts#L12) | Unresolved argument of vue#createApp |
| 10 | `VUE-007` | [apps/web/src/bootstrap.ts:42](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/web/src/bootstrap.ts#L42) | Unresolved argument of vue#createApp |
| 11 | `VUE-007` | [apps/web/src/bootstrap.ts:43](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/web/src/bootstrap.ts#L43) | Unresolved argument of vue#createApp |
| 12 | `VUE-007` | [apps/web/src/entrypoints/popup/popup.ts:12](https://github.com/doocs/md/blob/f448980426b3c78935e4e3d34769a89267c2fdaf/apps/web/src/entrypoints/popup/popup.ts#L12) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 84 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 25 | 0 | 0 |
| `vue` | 3.5.48 | 0 | 17 | 5 | 0 |
| `hono` | 5.0.4 | 0 | 6 | 3 | 4 |
| `express` | 5.3.0 | 0 | 8 | 2 | 2 |
| `multer` | 2.5.0 | 0 | 8 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 4 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.1195.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **153** | **12** | **6** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 1 | 0 |
| [`HONO-002`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L114-L116) | 0 | 4 | 0 | 0 |
| [`HONO-005`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222) | 0 | 2 | 0 | 0 |
| [`HONO-014`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L128-L130) | 0 | 0 | 0 | 4 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 3 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 36 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 8 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 32 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 2 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 2 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 3 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 4 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 8 | 0 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 17 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 101 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@antv/infographic`, `@aws-sdk/s3-request-presigner`, `@changesets/changelog-github`, `@changesets/cli`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-cpp`, `@codemirror/lang-css`, `@codemirror/lang-go`, `@codemirror/lang-html`, `@codemirror/lang-java`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-php`, `@codemirror/lang-python`, `@codemirror/lang-rust`, `@codemirror/lang-sql`, `@codemirror/lang-xml`, `@codemirror/lang-yaml`, `@codemirror/language`, `@codemirror/lint`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@fsegurai/codemirror-theme-vscode-dark`, `@fsegurai/codemirror-theme-vscode-light`, `@lucide/vue`, `@modelcontextprotocol/server`, `@replit/codemirror-indentation-markers`, `@tailwindcss/vite`, `@types/buffer-from`, `@types/diff-match-patch`, `@types/node`, `@types/vscode`, `@vitejs/plugin-vue`, `@vscode/vsce`, `@vue/devtools-api`, `@vueuse/core`, `@vueuse/shared`, `archiver`, `browser-image-compression`, `buffer-from`, `class-variance-authority`, `clsx`, `cross-env`, `crypto-es`, `diff-match-patch`, `entities`, `eslint`, `eslint-plugin-format`, `fflate`, `get-port`, `highlight.js`, `html-to-image`, `http-proxy-middleware`, `idb`, `isomorphic-dompurify`, `js-yaml`, `jsdom`, `juice`, `less`, `linkedom`, `lint-staged`, `marked`, `mermaid`, `nodemon`, `npm-run-all2`, `ohash`, `pinia`, `pinyin-pro`, `prettier`, `qiniu-js`, `reka-ui`, `rollup-plugin-visualizer`, `shx`, `simple-git-hooks`, `tailwind-merge`, `ts-loader`, `tsconfig-paths-webpack-plugin`, `tsx`, `tw-animate-css`, `typescript`, `unplugin-auto-import`, `unplugin-vue-components`, `uuid`, `vee-validate`, `vite-plugin-radar`, `vite-plugin-vue-devtools`, `vue-i18n`, `vue-pick-colors`, `vue-sonner`, `vue-tsc`, `webpack`, `webpack-cli`, `wrangler`, `wxt`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/doocs/md.git
cd md
git checkout f448980426b3c78935e4e3d34769a89267c2fdaf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
