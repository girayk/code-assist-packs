# omegaup/website-OFMI

The scan reported no problems. 13 of the 163 checks stayed open.

| | |
|---|---|
| Project | [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI) |
| Commit | [`9ca137b`](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 164 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 163 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 142 | The rule does not concern this place or the installed version |
| **Total** | **163** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [omegaup__website-OFMI.csv](omegaup__website-OFMI.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/lib/jwt.ts:10](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L10) | Unresolved condition argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [src/lib/jwt.ts:18](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L18) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-004` | [src/lib/jwt.ts:18](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L18) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-006` | [src/lib/jwt.ts:10](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L10) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 5 | `JWT-007` | [src/lib/jwt.ts:10](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L10) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 6 | `JWT-008` | [src/lib/jwt.ts:10](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L10) | Cannot verify jsonwebtoken#default.sign algorithm |
| 7 | `JWT-011` | [src/lib/jwt.ts:10](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L10) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 8 | `JWT-012` | [src/lib/jwt.ts:10](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L10) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 9 | `JWT-015` | [src/lib/jwt.ts:10](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/jwt.ts#L10) | Cannot verify jsonwebtoken#default.sign header |
| 10 | `NEXTAUTH-002` | [src/pages/api/auth/\[...nextauth\].ts:108](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/pages/api/auth/%5B...nextauth%5D.ts#L108) | Cannot verify next-auth#default providers |
| 11 | `NEXTAUTH-003` | [src/lib/auth.ts:52](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/lib/auth.ts#L52) | Cannot verify next-auth/jwt#getToken req |
| 12 | `NEXTAUTH-003` | [src/pages/\_\_/oauth/calendly.tsx:17](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/pages/__/oauth/calendly.tsx#L17) | Cannot verify next-auth/jwt#getToken req |
| 13 | `NEXTAUTH-003` | [src/pages/\_\_/oauth/gcloud.tsx:17](https://github.com/omegaup/website-OFMI/blob/9ca137b144d7e1ced3af2c04710ee307a0e374c7/src/pages/__/oauth/gcloud.tsx#L17) | Cannot verify next-auth/jwt#getToken req |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 1.6.0 | 0 | 0 | 0 | 36 |
| `@prisma/client` | 6.2.1 | 0 | 0 | 0 | 32 |
| `next` | 14.2.23 | 0 | 0 | 0 | 26 |
| `@testing-library/react` | 14.3.1 | 0 | 0 | 0 | 21 |
| `jsonwebtoken` | 9.0.2 | 0 | 2 | 9 | 5 |
| `next-auth` | 4.24.11 | 0 | 6 | 4 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 9 |
| `nodemailer` | 6.10.0 | 0 | 0 | 0 | 7 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 6 |
| `@reduxjs/toolkit` | 1.9.7 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **8** | **13** | **142** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 10 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 8 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 3 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 3 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 4 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 4 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 4 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 4 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 4 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 4 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 4 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 4 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 4 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 4 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 7 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 7 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 7 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 27 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 9 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.2.1 (rules cover 7.x), `@reduxjs/toolkit` 1.9.7 (rules cover 2.x), `@testing-library/react` 14.3.1 (rules cover 16.x), `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `next` 14.2.23 (rules cover 16.x), `nodemailer` 6.10.0 (rules cover 10.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.17 (rules cover 4.x), `vitest` 1.6.0 (rules cover 5.x).
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@headlessui/react`, `@heroicons/react`, `@mdx-js/loader`, `@mdx-js/react`, `@next-auth/prisma-adapter`, `@next/eslint-plugin-next`, `@next/mdx`, `@rjsf/core`, `@rjsf/utils`, `@rjsf/validator-ajv8`, `@sinclair/typebox`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@types/crypto-js`, `@types/jsonwebtoken`, `@types/mdx`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `autoprefixer`, `classnames`, `crypto-js`, `dotenv-cli`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `googleapis`, `jsdom`, `node-mocks-http`, `p-limit`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-calendar`, `react-calendly`, `react-redux`, `remark-frontmatter`, `remark-gfm`, `remark-mdx-frontmatter`, `sharp`, `swr`, `tailwindest`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/omegaup/website-OFMI.git
cd website-OFMI
git checkout 9ca137b144d7e1ced3af2c04710ee307a0e374c7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
