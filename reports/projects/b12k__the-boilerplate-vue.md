# b12k/the-boilerplate-vue

The scan reported no problems. 6 of the 63 checks stayed open.

| | |
|---|---|
| Project | [b12k/the-boilerplate-vue](https://github.com/b12k/the-boilerplate-vue) |
| Commit | [`0d609f4`](https://github.com/b12k/the-boilerplate-vue/tree/0d609f4ac25f54512ea12662e9bfe25c86427f26) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 82 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 63 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 43 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **63** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [b12k__the-boilerplate-vue.csv](b12k__the-boilerplate-vue.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VUE-005` | [src/app/create-app.ts:32](https://github.com/b12k/the-boilerplate-vue/blob/0d609f4ac25f54512ea12662e9bfe25c86427f26/src/app/create-app.ts#L32) | Unresolved argument of vue#createSSRApp |
| 2 | `VUE-005` | [tests/client/page-404.test.ts:11](https://github.com/b12k/the-boilerplate-vue/blob/0d609f4ac25f54512ea12662e9bfe25c86427f26/tests/client/page-404.test.ts#L11) | Unresolved argument of vue#createSSRApp |
| 3 | `VUE-007` | [src/app/create-app.ts:39](https://github.com/b12k/the-boilerplate-vue/blob/0d609f4ac25f54512ea12662e9bfe25c86427f26/src/app/create-app.ts#L39) | Unresolved argument of vue#createSSRApp |
| 4 | `VUE-007` | [src/app/create-app.ts:39](https://github.com/b12k/the-boilerplate-vue/blob/0d609f4ac25f54512ea12662e9bfe25c86427f26/src/app/create-app.ts#L39) | Unresolved argument of vue#createSSRApp |
| 5 | `VUE-007` | [tests/client/page-404.test.ts:11](https://github.com/b12k/the-boilerplate-vue/blob/0d609f4ac25f54512ea12662e9bfe25c86427f26/tests/client/page-404.test.ts#L11) | Unresolved argument of vue#createSSRApp |
| 6 | `VUE-007` | [tests/client/page-404.test.ts:11](https://github.com/b12k/the-boilerplate-vue/blob/0d609f4ac25f54512ea12662e9bfe25c86427f26/tests/client/page-404.test.ts#L11) | Unresolved argument of vue#createSSRApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `helmet` | 9.0.0 | 0 | 14 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 6 | 0 | 8 |
| `zod` | 4.6.7 | 0 | 13 | 0 | 0 |
| `vue` | 3.5.48 | 0 | 2 | 6 | 0 |
| `axios` | 1.22.0 | 0 | 5 | 0 | 2 |
| `redis` | 6.4.0 | 0 | 1 | 0 | 4 |
| `express` | 5.3.0 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **43** | **6** | **14** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 2 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 2 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 2 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 2 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 4 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `cookie-parser`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@b12k/branch-name-lint`, `@b12k/env-cmd`, `@b12k/vue3-router-gmc`, `@commitlint/config-conventional`, `@commitlint/types`, `@nitedani/shrink-ray-current`, `@rsbuild/plugin-vue`, `@rspack/cli`, `@rspack/core`, `@rspack/dev-server`, `@rstest/core`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@tailwindcss/postcss`, `@types/cookie-parser`, `@types/express`, `@types/node`, `@types/nunjucks`, `@types/webpack-env`, `@unhead/vue`, `commitlint`, `cross-env`, `css-loader`, `es-toolkit`, `eslint-plugin-perfectionist`, `htmlparser2`, `husky`, `ignore-loader`, `knip`, `lint-staged`, `nodemon`, `npm-check-updates`, `npm-run-all2`, `nunjucks`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `path-to-regexp`, `pinia`, `pino-http`, `pino-pretty`, `piscina`, `postcss`, `postcss-html`, `postcss-loader`, `purgecss`, `rspack-manifest-plugin`, `serve`, `shx`, `stylelint`, `stylelint-config-html`, `stylelint-config-standard-scss`, `typescript`, `ua-parser-js`, `vue-loader`, `vue-router`, `vue-style-loader`, `vue-tsc`, `wait-on`, `webpack-bundle-analyzer`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/b12k/the-boilerplate-vue.git
cd the-boilerplate-vue
git checkout 0d609f4ac25f54512ea12662e9bfe25c86427f26
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
