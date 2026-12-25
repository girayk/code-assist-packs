# nitrojs/nitro

The scan reported no problems. 14 of the 555 checks stayed open.

| | |
|---|---|
| Project | [nitrojs/nitro](https://github.com/nitrojs/nitro), "Build and Deploy Universal JavaScript Servers" |
| Commit | [`5b1a0e0`](https://github.com/nitrojs/nitro/tree/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,260 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 555 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 532 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **555** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nitrojs__nitro.csv](nitrojs__nitro.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [examples/fastify/server.node.ts:5](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/fastify/server.node.ts#L5) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-016` | [examples/fastify/server.node.ts:5](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/fastify/server.node.ts#L5) | Cannot verify fastify#default bodyLimit |
| 3 | `FASTIFY-021` | [examples/fastify/server.node.ts:5](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/fastify/server.node.ts#L5) | Cannot verify fastify#default schema.body |
| 4 | `REACT-DOM-001` | [examples/vite-rsc/app/framework/entry.browser.tsx:75](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-rsc/app/framework/entry.browser.tsx#L75) | A condition decides whether react-dom/client#createRoot runs |
| 5 | `REACT-DOM-001` | [examples/vite-ssr-tsr-react/src/main.tsx:21](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-ssr-tsr-react/src/main.tsx#L21) | A condition decides whether react-dom/client#default.createRoot runs |
| 6 | `REACT-DOM-002` | [examples/vite-rsc/app/framework/entry.browser.tsx:77](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-rsc/app/framework/entry.browser.tsx#L77) | A condition decides whether react-dom/client#hydrateRoot runs |
| 7 | `TQ-ROUTER-004` | [examples/rsbuild-ssr-tss-react/src/router.tsx:5](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/rsbuild-ssr-tss-react/src/router.tsx#L5) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 8 | `TQ-ROUTER-004` | [examples/vite-ssr-tsr-react/src/main.tsx:9](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-ssr-tsr-react/src/main.tsx#L9) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 9 | `TQ-ROUTER-004` | [examples/vite-ssr-tss-react/src/router.tsx:5](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-ssr-tss-react/src/router.tsx#L5) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 10 | `TQ-ROUTER-005` | [examples/vite-ssr-tsr-react/src/main.tsx:24](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-ssr-tsr-react/src/main.tsx#L24) | Cannot verify @tanstack/react-router#RouterProvider router |
| 11 | `VUE-005` | [examples/vite-ssr-vue-router/app/entry-client.ts:6](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-ssr-vue-router/app/entry-client.ts#L6) | Unresolved argument of vue#createSSRApp |
| 12 | `VUE-005` | [examples/vite-ssr-vue-router/app/entry-server.ts:11](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-ssr-vue-router/app/entry-server.ts#L11) | Unresolved argument of vue#createSSRApp |
| 13 | `VUE-007` | [examples/vite-ssr-vue-router/app/entry-client.ts:8](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-ssr-vue-router/app/entry-client.ts#L8) | Unresolved argument of vue#createSSRApp |
| 14 | `VUE-007` | [examples/vite-ssr-vue-router/app/entry-server.ts:13](https://github.com/nitrojs/nitro/blob/5b1a0e03d6498d8dfe64c4acdb2965af9a97a184/examples/vite-ssr-vue-router/app/entry-server.ts#L13) | Unresolved argument of vue#createSSRApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 475 | 0 | 0 |
| `@vitejs/plugin-react` | 6.4.0 | 0 | 20 | 0 | 4 |
| `@tanstack/react-router` | 1.171.0 | 0 | 15 | 4 | 0 |
| `react` | 19.3.1 | 0 | 7 | 0 | 0 |
| `vue` | 3.5.48 | 0 | 3 | 4 | 0 |
| `fastify` | 5.12.10 | 0 | 1 | 3 | 2 |
| `@trpc/server` | 11.37.2 | 0 | 4 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 2 | 3 | 0 |
| `vite` | 8.4.5 | 0 | 5 | 0 | 0 |
| `elysia` | 1.4.34 | 0 | 0 | 0 | 1 |
| `express` | 5.3.0 | 0 | 0 | 0 | 1 |
| `graphql` | 17.1.0 | 0 | 0 | 0 | 0 |
| `hono` | 5.0.5 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.5 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **532** | **14** | **9** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 1 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 2 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 2 | 1 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 3 | 0 | 0 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 1 | 0 | 0 |
| [`TRPC-004`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55) | 0 | 1 | 0 | 0 |
| [`TRPC-006`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-008`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 1 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 1 | 0 | 0 |
| [`VITE-003`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 4 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 67 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 294 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 23 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 79 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 11 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 2 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `graphql`, `hono`, `react-router`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 133 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apphosting/common`, `@azure/functions`, `@azure/static-web-apps-cli`, `@cloudflare/workers-types`, `@cloudflare/workers-utils`, `@deno/types`, `@faker-js/faker`, `@netlify/edge-functions`, `@netlify/functions`, `@pothos/core`, `@preact/preset-vite`, `@react-router/dev`, `@react-router/node`, `@rollup/plugin-alias`, `@rollup/plugin-commonjs`, `@rollup/plugin-inject`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@rsbuild/core`, `@rsbuild/plugin-react`, `@rspack/core`, `@scalar/api-reference`, `@scalar/openapi-types`, `@solidjs/meta`, `@solidjs/router`, `@solidjs/start`, `@tailwindcss/vite`, `@tanstack/react-router-devtools`, `@tanstack/react-start`, `@tanstack/router-plugin`, `@trpc/client`, `@types/aws-lambda`, `@types/estree`, `@types/etag`, `@types/express`, `@types/node`, `@types/picomatch`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/xml2js`, `@vercel/queue`, `@vgpu/wgsl`, `@vitejs/plugin-rsc`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `automd`, `c12`, `changelogen`, `chokidar`, `citty`, `compatx`, `confbox`, `consola`, `cookie-es`, `croner`, `crossws`, `db0`, `defu`, `destr`, `dot-prop`, `dotenv`, `env-runner`, `etag`, `execa`, `exsolve`, `get-port-please`, `get-tsconfig`, `giget`, `graphql-yoga`, `gzip-size`, `h3`, `hookable`, `httpxy`, `isbot`, `jiti`, `klona`, `knitwork`, `magic-string`, `mime`, `miniflare`, `mlly`, `mono-jsx`, `motion-v`, `nano-jsx`, `nf3`, `nypm`, `obuild`, `ocache`, `oxbox`, `oxfmt`, `oxlint`, `pathe`, `perfect-debounce`, `picomatch`, `pkg-types`, `preact`, `preact-render-to-string`, `pretty-bytes`, `rangi`, `react-refresh`, `rendu`, `rolldown`, `rollup`, `rou3`, `rsc-html-stream`, `scule`, `semver`, `shiki`, `solid-js`, `srvx`, `std-env`, `tailwind-merge`, `takumi-js`, `tinyglobby`, `typescript`, `ufo`, `ultrahtml`, `unctx`, `undocs`, `unenv`, `unhead`, `unstorage`, `unwasm`, `vgpu`, `vite-plugin-devtools-json`, `vite-plugin-solid`, `vite7`, `vue-router`, `wrangler`, `xml2js`, `zephyr-agent`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nitrojs/nitro.git
cd nitro
git checkout 5b1a0e03d6498d8dfe64c4acdb2965af9a97a184
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
