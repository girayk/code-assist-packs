# open-pencil/open-pencil

The scan reported no problems. 6,301 of the 10,412 checks stayed open.

| | |
|---|---|
| Project | [open-pencil/open-pencil](https://github.com/open-pencil/open-pencil) |
| Commit | [`43105fe`](https://github.com/open-pencil/open-pencil/tree/43105fe30ad0a0ee220ccd5b36a52361714e1aa1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8,433 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10,412 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,098 | The code follows the rule |
| Open | 6,301 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **10,412** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [open-pencil__open-pencil.csv.gz](open-pencil__open-pencil.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6,214 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 87 | It is added in a way that the source does not show completely. |
| **Total** | **6,301** | |

To see all 6,301 open checks, filter [open-pencil__open-pencil.csv.gz](open-pencil__open-pencil.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 2,621 | 6,160 | 0 |
| `vue` | 3.5.47 | 0 | 1,171 | 94 | 0 |
| `kysely` | 0.29.6 | 0 | 172 | 3 | 3 |
| `jose` | 6.2.19 | 0 | 56 | 11 | 1 |
| `@aws-sdk/client-s3` | 3.1184.0 | 0 | 21 | 28 | 4 |
| `ai` | 7.1.0 | 0 | 16 | 0 | 0 |
| `react` | 19.3.1 | 0 | 15 | 1 | 0 |
| `hono` | 5.0.2 | 0 | 8 | 0 | 0 |
| `nodemailer` | 10.6.3 | 0 | 4 | 1 | 3 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `better-auth` | 1.7.27 | 0 | 3 | 2 | 1 |
| `tailwindcss` | 4.3.5 | 0 | 4 | 0 | 0 |
| `vite` | 8.1.7 | 0 | 1 | 1 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4,098** | **6,301** | **13** |

<details>
<summary>Results by rule (71 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 8 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 3 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 5 | 0 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 1 | 15 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 13 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 13 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 4 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 4 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 1 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 2 | 0 | 0 |
| [`HONO-003`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174) | 0 | 2 | 0 | 0 |
| [`HONO-011`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L153-L153) | 0 | 2 | 0 | 0 |
| [`HONO-017`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/bearer-auth/index.ts#L85-L87) | 0 | 2 | 0 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 3 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 4 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 2 | 4 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 1 | 0 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 10 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 33 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 9 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 6 | 2 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 0 | 0 | 1 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 165 | 0 | 3 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 11 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`TAILWIND-001`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838) | 0 | 1 | 0 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 1 | 0 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 813 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 1,235 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 1,235 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 4 | 55 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 272 | 10 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 368 | 79 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 94 | 2 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 2,589 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1,883 | 21 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 121 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 22 | 3 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 12 | 13 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 11 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 6 | 9 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 203 | 15 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 884 | 1 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 33 | 52 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 287 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@acemir/cssom`, `@agentclientprotocol/sdk`, `@ai-sdk/anthropic`, `@ai-sdk/deepseek`, `@ai-sdk/google`, `@ai-sdk/harness`, `@ai-sdk/harness-pi`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/sandbox-just-bash`, `@ai-sdk/valibot`, `@ai-sdk/vue`, `@arethetypeswrong/cli`, `@atlaskit/pragmatic-drag-and-drop`, `@atlaskit/pragmatic-drag-and-drop-hitbox`, `@aws-sdk/s3-request-presigner`, `@better-auth/api-key`, `@better-auth/cimd`, `@better-auth/core`, `@better-auth/oauth-provider`, `@better-auth/passkey`, `@better-auth/utils`, `@cloudflare/workers-types`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-css`, `@codemirror/lang-html`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/language`, `@codemirror/lint`, `@codemirror/merge`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@comark/vue`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/format`, `@commitlint/is-ignored`, `@commitlint/types`, `@electric-sql/pglite`, `@feature-sliced/steiger-plugin`, `@figma/plugin-typings`, `@floating-ui/vue`, `@hono/node-server`, `@hono/standard-validator`, `@hpcc-js/wasm-zstd`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@iconify-json/tabler`, `@iconify/react`, `@iconify/utils`, `@iconify/vue`, `@internationalized/date`, `@lezer/common`, `@lezer/highlight`, `@lezer/javascript`, `@lezer/json`, `@lobehub/icons-static-svg`, `@lottie-animation-community/lottie-specs`, `@lottiefiles/dotlottie-web`, `@modelcontextprotocol/client`, `@modelcontextprotocol/ext-apps`, `@modelcontextprotocol/server`, `@nanostores/i18n`, `@nanostores/vue`, `@noble/hashes`, `@openfeature/server-sdk`, `@openrouter/ai-sdk-provider`, `@orpc/client`, `@orpc/contract`, `@orpc/openapi`, `@orpc/server`, `@oxc-project/types`, `@oxlint/plugins`, `@playwright/test`, `@posthog/cli`, `@posthog/core`, `@publint/pack`, `@realfavicongenerator/generate-favicon`, `@realfavicongenerator/image-adapter-node`, `@shikijs/langs`, `@shikijs/themes`, `@shikijs/vitepress-twoslash`, `@sigstore/bundle`, `@sketch-hq/sketch-file-format-ts`, `@smithy/fetch-http-handler`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-themes`, `@storybook/html-vite`, `@storybook/react-vite`, `@storybook/vue3-vite`, `@sveltejs/acorn-typescript`, `@tailwindcss/node`, `@tailwindcss/oxide`, `@tailwindcss/vite`, `@tanstack/hotkeys`, `@tanstack/vue-table`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-clipboard-manager`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `@tauri-apps/plugin-notification`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-os`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-updater`, `@trystero-p2p/mqtt`, `@types/bun`, `@types/css-tree`, `@types/cssesc`, `@types/culori`, `@types/diff`, `@types/jsesc`, `@types/mdast`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/proper-lockfile`, `@types/qrcode`, `@types/rbush`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/spdx-satisfies`, `@types/whatwg-mimetype`, `@types/ws`, `@typescript-eslint/utils`, `@typescript/native`, `@unhead/vue`, `@valibot/to-json-schema`, `@vitejs/plugin-vue`, `@vue-email/components`, `@vue-email/render`, `@vue/compiler-core`, `@vue/content-mapper`, `@vueuse/core`, `@wdio/cli`, `@wdio/globals`, `@wdio/local-runner`, `@wdio/mocha-framework`, `@wdio/spec-reporter`, `@wdio/tauri-service`, `@webgpu/types`, `@xmldom/xmldom`, `acorn`, `agentfmt`, `ajv`, `bidi-js`, `binaryen`, `bowser`, `citty`, `client-zip`, `cloudflare-redirect-parser`, `comark`, `copy-to-clipboard`, `css-tree`, `cssesc`, `culori`, `dedent`, `destr`, `diff`, `dockerfile-ast`, `elkjs`, `entities`, `es-toolkit`, `esbuild`, `eslint-plugin-compat`, `esrap`, `eventsource-parser`, `expect-webdriverio`, `fake-indexeddb`, `fast-check`, `fast-xml-builder`, `fflate`, `file-type`, `filename-reserved-regex`, `filenamify`, `fontoxpath`, `franc`, `fuse.js`, `happy-dom`, `harfbuzzjs`, `hast-util-to-html`, `hono-rate-limiter`, `html-void-elements`, `idb`, `image-size`, `is-network-error`, `jison`, `js-base64`, `jscpd`, `jsep`, `jsesc`, `jsondiffpatch`, `knap`, `knip`, `kysely-d1`, `kysely-pglite-dialect`, `lib0`, `mdast-util-from-markdown`, `mdn-data`, `mitata`, `motion`, `motion-dom`, `motion-v`, `nanoevents`, `nanostores`, `nanotar`, `ofetch`, `opencc-js`, `oxc-parser`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `package-manager-detector`, `parse5`, `partial-json`, `pathe`, `pixelmatch`, `pkg-types`, `portless`, `postcss-value-parser`, `posthog-node`, `pptxgenjs`, `proper-lockfile`, `property-information`, `publint`, `qrcode`, `radix-ui`, `rbush`, `reka-ui`, `rollup-plugin-license`, `semver`, `shaders`, `sharp`, `sherif`, `shiki`, `sigstore`, `smol-toml`, `spdx-satisfies`, `steiger`, `storybook`, `sucrase`, `svgpath`, `tailwind-variants`, `tinyexec`, `tsdown`, `tw-animate-css`, `twirlwind`, `typescript`, `ufo`, `unhead`, `unifont`, `unist-util-visit`, `unplugin-icons`, `unplugin-raw`, `unplugin-vue`, `unplugin-vue-components`, `vccs`, `vee-validate`, `vite-plugin-pwa`, `vite-plugin-singlefile`, `vitepress`, `vitepress-plugin-llms`, `vue-component-meta`, `vue-router`, `vue-tsc`, `webmcp-types`, `whaticon`, `whatwg-mimetype`, `woff2-encoder`, `workbox-expiration`, `workbox-precaching`, `workbox-routing`, `workbox-strategies`, `workbox-window`, `wrangler`, `ws`, `y-indexeddb`, `y-protocols`, `yaml`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/open-pencil/open-pencil.git
cd open-pencil
git checkout 43105fe30ad0a0ee220ccd5b36a52361714e1aa1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
