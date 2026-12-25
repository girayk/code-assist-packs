# netlify/examples

The scan reported no problems. 4 of the 183 checks stayed open.

| | |
|---|---|
| Project | [netlify/examples](https://github.com/netlify/examples) |
| Commit | [`bb3220a`](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 308 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 183 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 124 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 55 | The rule does not concern this place or the installed version |
| **Total** | **183** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [netlify__examples.csv](netlify__examples.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-005` | [examples/frameworks/nuxt-chat/server/api/anthropic.ts:18](https://github.com/netlify/examples/blob/bb3220a24ee79f8adb70b1c01fdffc90b38c6246/examples/frameworks/nuxt-chat/server/api/anthropic.ts#L18) | Cannot verify @anthropic-ai/sdk#default messages |
| 2 | `EXPRESS-007` | [examples/mcp/express-mcp/netlify/functions/express-mcp-server.ts:44](https://github.com/netlify/examples/blob/bb3220a24ee79f8adb70b1c01fdffc90b38c6246/examples/mcp/express-mcp/netlify/functions/express-mcp-server.ts#L44) | A condition decides whether express#default runs |
| 3 | `SUPABASE-002` | [examples/supabase-astro/src/utils/database.ts:8](https://github.com/netlify/examples/blob/bb3220a24ee79f8adb70b1c01fdffc90b38c6246/examples/supabase-astro/src/utils/database.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-003` | [examples/supabase-astro/src/utils/database.ts:8](https://github.com/netlify/examples/blob/bb3220a24ee79f8adb70b1c01fdffc90b38c6246/examples/supabase-astro/src/utils/database.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1, 19.2.0, 19.3.1 | 0 | 34 | 0 | 20 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 20 | 0 | 4 |
| `astro` | 4.15.9, 7.4.4 | 0 | 18 | 0 | 3 |
| `openai` | 4.54.0, 5.23.2, 7.45.1 | 0 | 8 | 0 | 11 |
| `@anthropic-ai/sdk` | 0.65.0, 1.3.0 | 0 | 11 | 1 | 6 |
| `axios` | 1.21.0 | 0 | 6 | 0 | 6 |
| `zod` | 4.6.7 | 0 | 9 | 0 | 0 |
| `express` | 5.3.0 | 0 | 6 | 1 | 1 |
| `react-dom` | 18.3.1, 19.2.0, 19.3.1 | 0 | 5 | 0 | 1 |
| `drizzle-orm` | 0.45.4 | 0 | 4 | 0 | 0 |
| `@supabase/supabase-js` | 2.118.0 | 0 | 1 | 2 | 0 |
| `jose` | 6.2.14 | 0 | 2 | 0 | 1 |
| `graphql` | 16.9.0 | 0 | 0 | 0 | 1 |
| `vite` | 5.4.3, 7.1.11, 8.3.5 | 0 | 0 | 0 | 1 |
| `hono` | 4.13.14 | 0 | 0 | 0 | 0 |
| `nuxt` | 4.6.3 | 0 | 0 | 0 | 0 |
| `resend` | 6.35.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.13, 4.1.15, 4.3.3 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.44 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **124** | **4** | **55** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 2 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 2 | 0 | 1 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 2 | 0 | 1 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 2 | 0 | 1 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 1 | 1 | 1 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 2 | 0 | 1 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 1 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 10 | 0 | 1 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 2 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 4 | 0 | 2 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 4 | 0 | 2 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 7 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 3 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 7 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 19 | 0 | 8 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 5 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 0 | 1 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 4 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.65.0 (rules cover 1.x), `astro` 4.15.9 (rules cover 7.x), `graphql` 16.9.0 (rules cover 17.x), `hono` 4.13.14 (rules cover 5.x), `openai` 4.54.0, 5.23.2 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.13 (rules cover 4.x), `vite` 5.4.3, 7.1.11 (rules cover 8.x).
- **No matching code.** The rules for `nuxt`, `resend`, `tailwindcss`, `vue` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `astro`, `react`, `react-dom`, `vite`, so their rules did not run.
- **No rule pack.** 82 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@11ty/eleventy`, `@astrojs/check`, `@astrojs/mdx`, `@astrojs/netlify`, `@astrojs/react`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/tailwind`, `@auth0/auth0-spa-js`, `@builder.io/qwik`, `@eslint/js`, `@faker-js/faker`, `@google/genai`, `@graphql-codegen/cli`, `@libsql/client`, `@modelcontextprotocol/sdk`, `@netlify/blobs`, `@netlify/edge-functions`, `@netlify/functions`, `@netlify/neon`, `@netlify/netlify-marketing-tokens`, `@netlify/remix-edge-adapter`, `@netlify/remix-runtime`, `@nuxtjs/tailwindcss`, `@qwikdev/astro`, `@remix-run/dev`, `@remix-run/eslint-config`, `@remix-run/react`, `@sanity/astro`, `@sanity/client`, `@shopify/cli`, `@shopify/hydrogen`, `@shopify/hydrogen-codegen`, `@shopify/prettier-config`, `@tailwindcss/vite`, `@total-typescript/ts-reset`, `@tsconfig/vite-react`, `@types/blobshape`, `@types/eslint`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react-swc`, `astro-expressive-code`, `astro-icon`, `blobshape`, `daisyui`, `drizzle-kit`, `eslint`, `eslint-plugin-hydrogen`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fetch-to-node`, `globals`, `graphql-tag`, `groq-sdk`, `isbot`, `langbase`, `lucide-react`, `marked`, `marked-shiki`, `motion`, `netlify-cli`, `prettier`, `react-is`, `react-markdown`, `react-router-dom`, `remark-gfm`, `sanity`, `sass`, `serverless-http`, `sharp`, `styled-components`, `svix`, `ts-node`, `tsx`, `typescript`, `typescript-eslint`, `unique-names-generator`, `vite-tsconfig-paths`, `vue-router`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/netlify/examples.git
cd examples
git checkout bb3220a24ee79f8adb70b1c01fdffc90b38c6246
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
