# maevsi/vibetype

The scan reported no problems. 14 of the 283 checks stayed open.

| | |
|---|---|
| Project | [maevsi/vibetype](https://github.com/maevsi/vibetype) |
| Commit | [`590d1ea`](https://github.com/maevsi/vibetype/tree/590d1eabdc75a060b11524cdf907603e25a76ed6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 378 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 283 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 267 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **283** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [maevsi__vibetype.csv](maevsi__vibetype.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/server/api/internal/service/tusd.post.ts:49](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/api/internal/service/tusd.post.ts#L49) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/server/api/internal/service/tusd.post.ts:69](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/api/internal/service/tusd.post.ts#L69) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 3 | `AWS-S3-005` | [src/server/api/internal/service/tusd.post.ts:49](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/api/internal/service/tusd.post.ts#L49) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 4 | `AWS-S3-007` | [src/server/utils/dependencies/aws.ts:26](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/aws.ts#L26) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 5 | `AWS-S3-008` | [src/server/utils/dependencies/aws.ts:26](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/aws.ts#L26) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 6 | `IOREDIS-009` | [src/server/utils/dependencies/redis.ts:9](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/redis.ts#L9) | Cannot verify ioredis#default protocol |
| 7 | `IOREDIS-010` | [src/server/utils/dependencies/redis.ts:9](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/redis.ts#L9) | Cannot verify ioredis#default sentinels |
| 8 | `IOREDIS-011` | [src/server/utils/dependencies/redis.ts:9](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/redis.ts#L9) | Cannot verify ioredis#default name |
| 9 | `IOREDIS-016` | [src/server/utils/dependencies/redis.ts:9](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/redis.ts#L9) | Cannot verify ioredis#default retryStrategy |
| 10 | `IOREDIS-017` | [src/server/utils/dependencies/redis.ts:9](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/redis.ts#L9) | Cannot verify ioredis#default maxRetriesPerRequest |
| 11 | `IOREDIS-019` | [src/server/utils/dependencies/redis.ts:9](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/redis.ts#L9) | Cannot verify ioredis#default himportFieldsets |
| 12 | `JOSE-005` | [src/server/middleware/i18n.ts:21](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/middleware/i18n.ts#L21) | Unresolved argument of jose#decodeJwt |
| 13 | `JOSE-011` | [src/server/utils/testingGraphql.ts:377](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/testingGraphql.ts#L377) | A condition decides whether jose#SignJWT runs |
| 14 | `NODEMAILER-004` | [src/server/utils/dependencies/nodemailer.ts:4](https://github.com/maevsi/vibetype/blob/590d1eabdc75a060b11524cdf907603e25a76ed6/src/server/utils/dependencies/nodemailer.ts#L4) | Cannot verify nodemailer#default.createTransport SES.sesClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 192 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 35 | 0 | 0 |
| `jose` | 6.3.1 | 0 | 15 | 2 | 0 |
| `vitest` | 5.1.2 | 0 | 15 | 0 | 0 |
| `nodemailer` | 10.6.6 | 0 | 5 | 1 | 2 |
| `ioredis` | 6.1.1 | 0 | 1 | 6 | 0 |
| `@aws-sdk/client-s3` | 3.1189.0 | 0 | 1 | 5 | 0 |
| `openai` | 7.73.0 | 0 | 3 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.47 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **267** | **14** | **2** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 11 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 11 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 11 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 4 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 6 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 5 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 8 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 61 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 114 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vue` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `nuxt`, so their rules did not run.
- **No rule pack.** 153 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sesv2`, `@aws-sdk/credential-providers`, `@axe-core/playwright`, `@comark/vue`, `@dargmuesli/nuxt-cookie-control`, `@dargmuesli/nuxt-vio`, `@eslint/js`, `@fontsource-variable/raleway`, `@graphql-codegen/add`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-urql-graphcache`, `@graphql-codegen/urql-introspection`, `@graphql-typed-document-node/core`, `@http-util/status-i18n`, `@iconify-json/fa6-brands`, `@iconify-json/fa6-solid`, `@iconify-json/heroicons`, `@iconify-json/heroicons-outline`, `@iconify-json/material-symbols`, `@iconify/tools`, `@iconify/utils`, `@internationalized/date`, `@lucide/vue`, `@nuxt/a11y`, `@nuxt/content`, `@nuxt/devtools`, `@nuxt/fonts`, `@nuxt/schema`, `@nuxt/scripts`, `@nuxtjs/html-validator`, `@nuxtjs/i18n`, `@nuxtjs/mdc`, `@nuxtjs/seo`, `@nuxtjs/turnstile`, `@pinia/nuxt`, `@playwright/test`, `@sentry/nuxt`, `@sentry/profiling-node`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@takumi-rs/core`, `@takumi-rs/helpers`, `@tanstack/vue-form`, `@tiptap/core`, `@tiptap/extension-text-align`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/vue-3`, `@types/downloadjs`, `@types/geojson`, `@types/html-to-text`, `@types/lodash-es`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/seedrandom`, `@types/trusted-types`, `@urql/core`, `@urql/devtools`, `@urql/exchange-graphcache`, `@urql/exchange-request-policy`, `@urql/vue`, `@vite-pwa/nuxt`, `@vite-pwa/workbox-swkit`, `@vueuse/core`, `@zxcvbn-ts/core`, `@zxcvbn-ts/language-common`, `@zxcvbn-ts/language-de`, `@zxcvbn-ts/language-en`, `browserslist-useragent-regexp`, `camelcase-keys`, `class-variance-authority`, `clsx`, `comark`, `consola`, `cookie-es`, `cross-env`, `css-element-queries`, `defu`, `downloadjs`, `eslint`, `eslint-config-prettier`, `eslint-plugin-only-error`, `eslint-plugin-prettier`, `firebase`, `firebase-admin`, `html-to-text`, `html-validate`, `ical-generator`, `ical.js`, `isomorphic-dompurify`, `js-confetti`, `kafkajs`, `leaflet`, `leaflet-geosearch`, `leaflet.markercluster`, `libphonenumber-js`, `lodash-es`, `lru-cache`, `nitro`, `nuxt-email-renderer`, `nuxt-og-image`, `nuxt-schema-org`, `nuxt-security`, `nuxtseo-devtools-host`, `ofetch`, `pinia`, `postcss-html`, `postgres`, `prettier`, `prettier-plugin-tailwindcss`, `pretty-bytes`, `prosemirror-commands`, `prosemirror-dropcursor`, `prosemirror-gapcursor`, `prosemirror-history`, `prosemirror-keymap`, `prosemirror-model`, `prosemirror-schema-list`, `prosemirror-state`, `prosemirror-transform`, `prosemirror-view`, `qrcode.vue`, `reka-ui`, `seedrandom`, `shadcn-nuxt`, `sharp`, `slugify`, `stylelint`, `stylelint-config-html`, `stylelint-config-recommended`, `stylelint-config-recommended-vue`, `stylelint-config-standard`, `stylelint-no-unsupported-browser-features`, `tailwind-merge`, `tus-js-client`, `tw-animate-css`, `typescript`, `typescript-eslint`, `ua-parser-js`, `ufo`, `unplugin-icons`, `unplugin-vue-components`, `uqr`, `vaul-vue`, `vue-advanced-cropper`, `vue-qrcode-reader`, `vue-router`, `vue-sonner`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/maevsi/vibetype.git
cd vibetype
git checkout 590d1eabdc75a060b11524cdf907603e25a76ed6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
