# sveltejs/svelte.dev

The scan reported 9 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [sveltejs/svelte.dev](https://github.com/sveltejs/svelte.dev), "monorepo for svelte.dev" |
| Commit | [`42b67cf`](https://github.com/sveltejs/svelte.dev/tree/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 310 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 78 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 9 | Code Assist found that the code breaks the rule |
| Passed | 38 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **78** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sveltejs__svelte.dev.csv](sveltejs__svelte.dev.csv).

## Findings

### 1. Warning: `SVELTEKIT-010`, 9 places

| | |
|---|---|
| Rule | `SVELTEKIT-010` ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186)) |
| Severity | Warning |
| Library | `@sveltejs/kit` 3.4.0 |
| Review | Confirmed by reading the code: 7, Confirmed by a script: 2 |

**Problem.** json() and text() are deprecated in SvelteKit 3.

**Fix.** Return Response.json(data, init) or new Response(text, init) from endpoints.

<details>
<summary>All 9 places</summary>

- [apps/svelte.dev/src/routes/(authed)/playground/api/\[id\].json/+server.ts:19](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/%28authed%29/playground/api/%5Bid%5D.json/%2Bserver.ts#L19)
- [apps/svelte.dev/src/routes/(authed)/playground/api/\[id\].json/+server.ts:54](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/%28authed%29/playground/api/%5Bid%5D.json/%2Bserver.ts#L54)
- [apps/svelte.dev/src/routes/(authed)/playground/api/examples/all.json/+server.ts:45](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/%28authed%29/playground/api/examples/all.json/%2Bserver.ts#L45)
- [apps/svelte.dev/src/routes/(authed)/playground/create.json/+server.js:15](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/%28authed%29/playground/create.json/%2Bserver.js#L15)
- [apps/svelte.dev/src/routes/content.json/+server.ts:11](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/content.json/%2Bserver.ts#L11)
- [apps/svelte.dev/src/routes/devtools/updates.json/+server.ts:25](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/devtools/updates.json/%2Bserver.ts#L25)
- [apps/svelte.dev/src/routes/docs/experimental/sections.json/+server.ts:7](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/docs/experimental/sections.json/%2Bserver.ts#L7)
- [apps/svelte.dev/src/routes/e/tmp/codes.json/+server.ts:42](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/e/tmp/codes.json/%2Bserver.ts#L42)
- [apps/svelte.dev/src/routes/tutorial/api/album/+server.ts:4](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/tutorial/api/album/%2Bserver.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [apps/svelte.dev/src/lib/db/client.js:19](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/lib/db/client.js#L19) | A condition decides whether @supabase/supabase-js#createClient runs |
| 2 | `SUPABASE-003` | [apps/svelte.dev/src/lib/db/client.js:19](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/lib/db/client.js#L19) | A condition decides whether @supabase/supabase-js#createClient runs |
| 3 | `SUPABASE-006` | [apps/svelte.dev/src/lib/db/client.js:19](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/lib/db/client.js#L19) | A condition decides whether @supabase/supabase-js#createClient runs |
| 4 | `SVELTE-006` | [packages/site-kit/src/lib/docs/hover.ts:56](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/packages/site-kit/src/lib/docs/hover.ts#L56) | A condition decides whether svelte#mount runs |
| 5 | `SVELTEKIT-002` | [apps/svelte.dev/src/routes/(authed)/playground/\[...id\]/+page.server.ts:9](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/%28authed%29/playground/%5B...id%5D/%2Bpage.server.ts#L9) | A condition decides whether @sveltejs/kit#error runs |
| 6 | `SVELTEKIT-002` | [apps/svelte.dev/src/routes/(authed)/playground/\[...id\]/embed/+page.server.ts:7](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/%28authed%29/playground/%5B...id%5D/embed/%2Bpage.server.ts#L7) | A condition decides whether @sveltejs/kit#error runs |
| 7 | `SVELTEKIT-002` | [apps/svelte.dev/src/routes/blog/\[slug\]/+page.server.js:8](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/blog/%5Bslug%5D/%2Bpage.server.js#L8) | A condition decides whether @sveltejs/kit#error runs |
| 8 | `SVELTEKIT-002` | [apps/svelte.dev/src/routes/blog/\[slug\]/card.png/+server.ts:62](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/blog/%5Bslug%5D/card.png/%2Bserver.ts#L62) | A condition decides whether @sveltejs/kit#error runs |
| 9 | `SVELTEKIT-002` | [apps/svelte.dev/src/routes/devtools/updates.json/+server.ts:17](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/devtools/updates.json/%2Bserver.ts#L17) | A condition decides whether @sveltejs/kit#error runs |
| 10 | `SVELTEKIT-002` | [apps/svelte.dev/src/routes/docs/\[topic\]/llms.txt/+server.ts:22](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/docs/%5Btopic%5D/llms.txt/%2Bserver.ts#L22) | A condition decides whether @sveltejs/kit#error runs |
| 11 | `SVELTEKIT-002` | [apps/svelte.dev/src/routes/e/kit/\[code\]/+page.server.ts:12](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/e/kit/%5Bcode%5D/%2Bpage.server.ts#L12) | A condition decides whether @sveltejs/kit#error runs |
| 12 | `SVELTEKIT-003` | [apps/svelte.dev/content/tutorial/04-advanced-sveltekit/04-advanced-routing/04-route-groups/+assets/app-b/src/routes/(authed)/+layout.server.js:5](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/content/tutorial/04-advanced-sveltekit/04-advanced-routing/04-route-groups/%2Bassets/app-b/src/routes/%28authed%29/%2Blayout.server.js#L5) | A condition decides whether @sveltejs/kit#redirect runs |
| 13 | `SVELTEKIT-003` | [apps/svelte.dev/src/hooks.server.js:73](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/hooks.server.js#L73) | A condition decides whether @sveltejs/kit#redirect runs |
| 14 | `SVELTEKIT-003` | [apps/svelte.dev/src/hooks.server.js:79](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/hooks.server.js#L79) | A condition decides whether @sveltejs/kit#redirect runs |
| 15 | `SVELTEKIT-003` | [apps/svelte.dev/src/hooks.server.js:84](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/hooks.server.js#L84) | A condition decides whether @sveltejs/kit#redirect runs |
| 16 | `SVELTEKIT-003` | [apps/svelte.dev/src/hooks.server.js:89](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/hooks.server.js#L89) | A condition decides whether @sveltejs/kit#redirect runs |
| 17 | `SVELTEKIT-003` | [apps/svelte.dev/src/hooks.server.js:107](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/hooks.server.js#L107) | A condition decides whether @sveltejs/kit#redirect runs |
| 18 | `SVELTEKIT-003` | [apps/svelte.dev/src/routes/(authed)/playground/embed/+page.server.ts:5](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/%28authed%29/playground/embed/%2Bpage.server.ts#L5) | A condition decides whether @sveltejs/kit#redirect runs |
| 19 | `SVELTEKIT-003` | [apps/svelte.dev/src/routes/(authed)/playground/embed/+page.server.ts:7](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/%28authed%29/playground/embed/%2Bpage.server.ts#L7) | A condition decides whether @sveltejs/kit#redirect runs |
| 20 | `SVELTEKIT-003` | [apps/svelte.dev/src/routes/docs/\[topic\]/\[...path=documentation\]/+layout.server.ts:11](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/docs/%5Btopic%5D/%5B...path%3Ddocumentation%5D/%2Blayout.server.ts#L11) | A condition decides whether @sveltejs/kit#redirect runs |
| 21 | `SVELTEKIT-003` | [apps/svelte.dev/src/routes/e/\[code\]/+page.server.ts:32](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/e/%5Bcode%5D/%2Bpage.server.ts#L32) | A condition decides whether @sveltejs/kit#redirect runs |
| 22 | `SVELTEKIT-003` | [apps/svelte.dev/src/routes/e/\[code\]/+page.server.ts:34](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/e/%5Bcode%5D/%2Bpage.server.ts#L34) | A condition decides whether @sveltejs/kit#redirect runs |
| 23 | `SVELTEKIT-003` | [apps/svelte.dev/src/routes/tutorial/\[...slug\]/+page.server.ts:17](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/tutorial/%5B...slug%5D/%2Bpage.server.ts#L17) | A condition decides whether @sveltejs/kit#redirect runs |
| 24 | `SVELTEKIT-003` | [apps/svelte.dev/src/routes/tutorial/\[...slug\]/+page.server.ts:20](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/routes/tutorial/%5B...slug%5D/%2Bpage.server.ts#L20) | A condition decides whether @sveltejs/kit#redirect runs |
| 25 | `VALIBOT-015` | [apps/svelte.dev/src/env.ts:6](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/env.ts#L6) | Cannot verify valibot#optional ~run |
| 26 | `VALIBOT-015` | [apps/svelte.dev/src/env.ts:9](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/env.ts#L9) | Cannot verify valibot#optional ~run |
| 27 | `VALIBOT-015` | [apps/svelte.dev/src/env.ts:12](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/env.ts#L12) | Cannot verify valibot#optional ~run |
| 28 | `VALIBOT-015` | [apps/svelte.dev/src/env.ts:15](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/env.ts#L15) | Cannot verify valibot#optional ~run |
| 29 | `VALIBOT-015` | [apps/svelte.dev/src/env.ts:18](https://github.com/sveltejs/svelte.dev/blob/42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4/apps/svelte.dev/src/env.ts#L18) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 3.4.0, 3.7.0 | 9 | 34 | 20 | 0 |
| `valibot` | 1.5.0 | 0 | 0 | 5 | 0 |
| `svelte` | 5.63.0 | 0 | 1 | 1 | 2 |
| `@supabase/supabase-js` | 2.97.0 | 0 | 0 | 3 | 0 |
| `vitest` | 5.1.2 | 0 | 3 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.16, 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **9** | **38** | **29** | **2** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 0 | 1 | 0 |
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 0 | 0 | 2 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 17 | 7 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 17 | 13 | 0 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 9 | 0 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 5 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@testing-library/user-event`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `svelte`, `vite`, so their rules did not run.
- **No rule pack.** 109 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-css`, `@codemirror/lang-html`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/language`, `@codemirror/lint`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@fontsource/atkinson-hyperlegible`, `@fontsource/dm-serif-display`, `@fontsource/eb-garamond`, `@fontsource/fira-mono`, `@fontsource/fira-sans`, `@jridgewell/sourcemap-codec`, `@lezer/common`, `@lezer/highlight`, `@lezer/javascript`, `@lezer/lr`, `@replit/codemirror-lang-svelte`, `@replit/codemirror-vim`, `@resvg/resvg-js`, `@rich_harris/svelte-split-pane`, `@rollup/browser`, `@rollup/wasm-node`, `@sveltejs/acorn-typescript`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-bun`, `@sveltejs/adapter-netlify`, `@sveltejs/adapter-vercel`, `@sveltejs/enhanced-img`, `@sveltejs/package`, `@sveltejs/sv-utils`, `@sveltejs/svelte-json-tree`, `@sveltejs/vite-plugin-svelte`, `@testing-library/dom`, `@testing-library/svelte`, `@twinkleplop/bash`, `@twinkleplop/core`, `@twinkleplop/css`, `@twinkleplop/dotenv`, `@twinkleplop/html`, `@twinkleplop/http`, `@twinkleplop/ini`, `@twinkleplop/javascript`, `@twinkleplop/json`, `@twinkleplop/jsonc`, `@twinkleplop/markdown`, `@twinkleplop/shellsession`, `@twinkleplop/svelte`, `@twinkleplop/toml`, `@twinkleplop/tsx`, `@twinkleplop/twoslash`, `@twinkleplop/typescript`, `@twinkleplop/yaml`, `@types/d3-geo`, `@types/estree`, `@types/node`, `@vercel/analytics`, `@vercel/config`, `@vercel/speed-insights`, `@webcontainer/api`, `acorn`, `adm-zip`, `ansi-to-html`, `base64-js`, `browserslist`, `chokidar`, `codemirror`, `cookie`, `d3-geo`, `d3-geo-projection`, `devalue`, `do-not-zip`, `esbuild`, `esbuild-wasm`, `esm-env`, `esrap`, `flexsearch`, `flru`, `jimp`, `json5`, `lightningcss`, `locate-character`, `magic-string`, `marked`, `minimatch`, `port-authority`, `prettier`, `prettier-plugin-svelte`, `publint`, `resolve.exports`, `satori`, `satori-html`, `sv`, `svelte-check`, `svelte-preprocess`, `tarparser`, `tiny-glob`, `tippy.js`, `topojson-client`, `typescript`, `ws`, `yootils`, `zimmerframe`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sveltejs/svelte.dev.git
cd svelte.dev
git checkout 42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
