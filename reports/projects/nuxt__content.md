# nuxt/content

The scan reported no problems. 2 of the 245 checks stayed open.

| | |
|---|---|
| Project | [nuxt/content](https://github.com/nuxt/content), "Write your content inside your Nuxt app" |
| Commit | [`9916b0d`](https://github.com/nuxt/content/tree/9916b0d24355d87f099fe58596c99e4b160754a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 195 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 245 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 120 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 123 | The rule does not concern this place or the installed version |
| **Total** | **245** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nuxt__content.csv](nuxt__content.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `VITEST-001` | [test/unit/developmentCacheOrdering.test.ts:34](https://github.com/nuxt/content/blob/9916b0d24355d87f099fe58596c99e4b160754a6/test/unit/developmentCacheOrdering.test.ts#L34) | A condition decides whether vitest#vi.spyOn runs |
| 2 | `VITEST-001` | [test/unit/developmentCacheOrdering.test.ts:71](https://github.com/nuxt/content/blob/9916b0d24355d87f099fe58596c99e4b160754a6/test/unit/developmentCacheOrdering.test.ts#L71) | A condition decides whether vitest#vi.spyOn runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 123 |
| `vitest` | 5.1.2 | 0 | 111 | 2 | 0 |
| `nuxt` | 4.7.1 | 0 | 8 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 0 | 0 | 0 |
| `valibot` | 1.6.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **120** | **2** | **123** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 1 | 0 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 5 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 28 | 2 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 34 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 43 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 49 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 5 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 68 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `drizzle-orm`, `valibot` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 91 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@libsql/client`, `@nuxt/devtools`, `@nuxt/eslint-config`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxthub/core`, `@nuxtjs/i18n`, `@nuxtjs/mdc`, `@nuxtjs/plausible`, `@shikijs/langs`, `@sqlite.org/sqlite-wasm`, `@standard-schema/spec`, `@types/better-sqlite3`, `@types/bun`, `@types/hast`, `@types/mdast`, `@types/micromatch`, `@types/node`, `@types/pg`, `@types/ws`, `@valibot/to-json-schema`, `@vercel/analytics`, `@vercel/speed-insights`, `@vue/test-utils`, `@vueuse/nuxt`, `@webcontainer/env`, `better-sqlite3`, `c12`, `chokidar`, `consola`, `csvtojson`, `db0`, `defu`, `destr`, `docus`, `drizzle-kit`, `eslint`, `git-url-parse`, `h3`, `happy-dom`, `hookable`, `isomorphic-git`, `jiti`, `json-schema-to-typescript-lite`, `mdast-util-to-hast`, `mdast-util-to-string`, `mdclint`, `micromark`, `micromark-util-character`, `micromark-util-chunked`, `micromark-util-resolve-all`, `micromark-util-sanitize-uri`, `micromark-util-types`, `micromatch`, `minimark`, `minimatch`, `minisearch`, `nuxt-component-meta`, `nuxt-llms`, `nuxt-studio`, `nypm`, `ohash`, `pathe`, `pkg-types`, `remark-code-import`, `remark-emoji`, `remark-mdc`, `rou3`, `scule`, `shiki`, `shiki-transformer-color-highlight`, `slugify`, `socket.io-client`, `std-env`, `tinyglobby`, `typescript`, `ufo`, `unctx`, `unified`, `unist-util-stringify-position`, `unist-util-visit`, `unplugin`, `untyped`, `vue-component-meta`, `vue-tsc`, `wrangler`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nuxt/content.git
cd content
git checkout 9916b0d24355d87f099fe58596c99e4b160754a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
