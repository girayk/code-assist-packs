# QCCareerSchool-Org/info.qcmakeupacademy.com

The scan reported no problems. 17 of the 555 checks stayed open.

| | |
|---|---|
| Project | [QCCareerSchool-Org/info.qcmakeupacademy.com](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com) |
| Commit | [`4bc6fbb`](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/tree/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 132 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 555 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 125 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 413 | The rule does not concern this place or the installed version |
| **Total** | **555** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [QCCareerSchool-Org__info.qcmakeupacademy.com.csv](QCCareerSchool-Org__info.qcmakeupacademy.com.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-011` | [src/lib/jwt.ts:20](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/lib/jwt.ts#L20) | Unresolved argument of jose#EncryptJWT |
| 2 | `NEXT-FETCH-001` | [src/app/(tailwind)/makeup-coaching/page.tsx:1](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28tailwind%29/makeup-coaching/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-IMAGE-001` | [src/app/(bootstrap)/(landing-pages)/makeup-artistry-course-catalog/about-section/index.tsx:11](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28bootstrap%29/%28landing-pages%29/makeup-artistry-course-catalog/about-section/index.tsx#L11) | Cannot verify next/image#default width, height |
| 5 | `NEXT-IMAGE-001` | [src/app/(bootstrap)/(landing-pages)/makeup-artistry-course-catalog/index.tsx:53](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28bootstrap%29/%28landing-pages%29/makeup-artistry-course-catalog/index.tsx#L53) | Cannot verify next/image#default width, height |
| 6 | `NEXT-IMAGE-001` | [src/app/(bootstrap)/(landing-pages)/makeup-artistry-course-catalog/makeup-kit-section/index.tsx:16](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28bootstrap%29/%28landing-pages%29/makeup-artistry-course-catalog/makeup-kit-section/index.tsx#L16) | Cannot verify next/image#default width, height |
| 7 | `NEXT-IMAGE-001` | [src/app/(bootstrap)/(landing-pages)/makeup-artistry-course-catalog/testimonial-section/index.tsx:21](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28bootstrap%29/%28landing-pages%29/makeup-artistry-course-catalog/testimonial-section/index.tsx#L21) | Cannot verify next/image#default width, height |
| 8 | `NEXT-IMAGE-001` | [src/app/(bootstrap)/(landing-pages)/skincare-consultant-course-catalog/certification-section/index.tsx:16](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28bootstrap%29/%28landing-pages%29/skincare-consultant-course-catalog/certification-section/index.tsx#L16) | Cannot verify next/image#default width, height |
| 9 | `NEXT-IMAGE-001` | [src/app/(bootstrap)/(landing-pages)/skincare-consultant-course-catalog/discounts-section/index.tsx:11](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28bootstrap%29/%28landing-pages%29/skincare-consultant-course-catalog/discounts-section/index.tsx#L11) | Cannot verify next/image#default width, height |
| 10 | `NEXT-IMAGE-001` | [src/app/(bootstrap)/(landing-pages)/skincare-consultant-course-catalog/testimonials-section/image-circle.tsx:13](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28bootstrap%29/%28landing-pages%29/skincare-consultant-course-catalog/testimonials-section/image-circle.tsx#L13) | Cannot verify next/image#default width, height |
| 11 | `NEXT-IMAGE-001` | [src/app/(tailwind)/makeup-coaching/\_components/instructor/index.tsx:30](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28tailwind%29/makeup-coaching/_components/instructor/index.tsx#L30) | Cannot verify next/image#default width, height |
| 12 | `NEXT-IMAGE-001` | [src/app/(tailwind)/makeup-coaching/\_components/testimonials/index.tsx:57](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28tailwind%29/makeup-coaching/_components/testimonials/index.tsx#L57) | Cannot verify next/image#default width, height |
| 13 | `NEXT-IMAGE-001` | [src/components/activeCampaignForm/form.tsx:170](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/components/activeCampaignForm/form.tsx#L170) | Cannot verify next/image#default width, height |
| 14 | `NEXT-IMAGE-001` | [src/components/brevoForm/form.tsx:160](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/components/brevoForm/form.tsx#L160) | Cannot verify next/image#default width, height |
| 15 | `NEXT-IMAGE-001` | [src/components/logo/index.tsx:12](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/components/logo/index.tsx#L12) | Cannot verify next/image#default width, height |
| 16 | `NEXT-RSC-001` | [src/app/(tailwind)/makeup-coaching/page.tsx:1](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/%28tailwind%29/makeup-coaching/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com/blob/4bc6fbb3c3a6e95af69539310c2d7cf616a2424f/src/app/layout.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.9 | 0 | 82 | 16 | 413 |
| `react` | 19.2.7 | 0 | 39 | 0 | 0 |
| `jose` | 6.2.3 | 0 | 4 | 1 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **125** | **17** | **413** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 183 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 6 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 183 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 20 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 12 | 2 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 10 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 44 | 2 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 10 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 16 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@testing-library/react`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 53 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@eslint/compat`, `@eslint/js`, `@faker-js/faker`, `@fullhuman/postcss-purgecss`, `@next/third-parties`, `@stylistic/eslint-plugin`, `@swc/jest`, `@tailwindcss/postcss`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/big.js`, `@types/jest`, `@types/jest-axe`, `@types/js-cookie`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/react-scroll`, `@types/uuid`, `autoprefixer`, `babel-plugin-react-compiler`, `big.js`, `bootstrap`, `eslint`, `eslint-config-next`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `framer-motion`, `generic-result-type`, `jest`, `jest-axe`, `jest-environment-jsdom`, `jiti`, `js-cookie`, `lucide-react`, `postcss-flexbugs-fixes`, `postcss-import`, `postcss-load-config`, `postcss-preset-env`, `qs`, `react-awesome-reveal`, `react-google-recaptcha-v3`, `react-icons`, `react-phone-number-input`, `react-scroll`, `sass`, `server-only`, `typescript`, `typescript-eslint`, `use-window-listener`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/QCCareerSchool-Org/info.qcmakeupacademy.com.git
cd info.qcmakeupacademy.com
git checkout 4bc6fbb3c3a6e95af69539310c2d7cf616a2424f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
