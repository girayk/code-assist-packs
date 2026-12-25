# dargmuesli/creal

The scan reported no problems. 6 of the 10 checks stayed open.

| | |
|---|---|
| Project | [dargmuesli/creal](https://github.com/dargmuesli/creal) |
| Commit | [`608128a`](https://github.com/dargmuesli/creal/tree/608128a963ec0f6cad3c102f9c2638782aac89c5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dargmuesli__creal.csv](dargmuesli__creal.csv).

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
| 1 | `AWS-S3-004` | [src/server/api/\_\_sitemap\_\_/mixes.get.ts:37](https://github.com/dargmuesli/creal/blob/608128a963ec0f6cad3c102f9c2638782aac89c5/src/server/api/__sitemap__/mixes.get.ts#L37) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 2 | `AWS-S3-004` | [src/server/api/player/get-object.get.ts:40](https://github.com/dargmuesli/creal/blob/608128a963ec0f6cad3c102f9c2638782aac89c5/src/server/api/player/get-object.get.ts#L40) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/server/api/player/playlists.get.ts:125](https://github.com/dargmuesli/creal/blob/608128a963ec0f6cad3c102f9c2638782aac89c5/src/server/api/player/playlists.get.ts#L125) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 4 | `AWS-S3-004` | [src/server/api/player/signed-url.get.ts:39](https://github.com/dargmuesli/creal/blob/608128a963ec0f6cad3c102f9c2638782aac89c5/src/server/api/player/signed-url.get.ts#L39) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-005` | [src/server/api/player/get-object.get.ts:40](https://github.com/dargmuesli/creal/blob/608128a963ec0f6cad3c102f9c2638782aac89c5/src/server/api/player/get-object.get.ts#L40) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [src/server/api/player/signed-url.get.ts:39](https://github.com/dargmuesli/creal/blob/608128a963ec0f6cad3c102f9c2638782aac89c5/src/server/api/player/signed-url.get.ts#L39) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@aws-sdk/client-s3` | 3.1194.0 | 0 | 2 | 6 | 1 |
| `graphql` | 17.1.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.48 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **6** | **1** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 4 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vue` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `nuxt`, so their rules did not run.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@axe-core/playwright`, `@dargmuesli/nuxt-cookie-control`, `@dargmuesli/nuxt-vio`, `@dargmuesli/nuxt-vio-testing`, `@eslint/js`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-codegen/typescript-urql-graphcache`, `@graphql-codegen/urql-introspection`, `@graphql-typed-document-node/core`, `@headlessui/vue`, `@heroicons/vue`, `@intlify/core-base`, `@nuxt/fonts`, `@nuxt/scripts`, `@pinia/nuxt`, `@playwright/test`, `@types/html-to-text`, `@types/lodash-es`, `@types/node`, `@urql/core`, `@urql/devtools`, `@urql/exchange-graphcache`, `@urql/vue`, `@videojs/html`, `@vuelidate/core`, `@vuelidate/validators`, `@vueuse/router`, `clsx`, `consola`, `cross-env`, `defu`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `html-to-text`, `lodash-es`, `lru-cache`, `marked`, `nitro`, `nuxt-security`, `pinia`, `postcss-html`, `prettier`, `prettier-plugin-tailwindcss`, `pretty-bytes`, `serve`, `sharp`, `stylelint`, `stylelint-config-html`, `stylelint-config-recommended`, `stylelint-config-recommended-vue`, `stylelint-config-standard`, `stylelint-no-unsupported-browser-features`, `tailwind-merge`, `typescript`, `typescript-eslint`, `ufo`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dargmuesli/creal.git
cd creal
git checkout 608128a963ec0f6cad3c102f9c2638782aac89c5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
