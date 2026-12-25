# doxa-innovations/doxa_plc_main_website

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [doxa-innovations/doxa_plc_main_website](https://github.com/doxa-innovations/doxa_plc_main_website) |
| Commit | [`447eacf`](https://github.com/doxa-innovations/doxa_plc_main_website/tree/447eacf3da3bc878b81024ea17ee2dd0fbd54296) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 286 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 310 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 259 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 23 | The rule does not concern this place or the installed version |
| **Total** | **310** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [doxa-innovations__doxa_plc_main_website.csv](doxa-innovations__doxa_plc_main_website.csv).

## Findings

### 1. Warning: `NEXT-IMAGE-001`, 1 place

| | |
|---|---|
| Rule | `NEXT-IMAGE-001` ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118)) |
| Severity | Warning |
| Library | `next` 16.4.6 |
| Review | Confirmed by reading the code |

**Problem.** next/image#default requires width and height.

**Fix.** Supply the intrinsic width and height or use fill with an appropriate parent.

<details>
<summary>The place</summary>

- [\_archive/src/app/works/page.tsx:113](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/_archive/src/app/works/page.tsx#L113)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 2 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/next.config.ts#L1) | Unresolved configuration field distDir |
| 3 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/next.config.ts#L1) | Unresolved configuration field basePath |
| 4 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/next.config.ts#L1) | Unresolved configuration combination |
| 5 | `NEXT-IMAGE-001` | [components/marketing/ServiceFigure.tsx:116](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/marketing/ServiceFigure.tsx#L116) | Cannot verify next/image#default width, height |
| 6 | `NEXT-IMAGE-001` | [components/sections/ProcessOrbit.tsx:119](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/sections/ProcessOrbit.tsx#L119) | Cannot verify next/image#default width, height |
| 7 | `NEXT-LINK-001` | [\_archive/src/Components/Partnership.tsx:59](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/_archive/src/Components/Partnership.tsx#L59) | Cannot verify next/link#default href, as |
| 8 | `NEXT-LINK-001` | [\_archive/src/Components/StatCard.tsx:53](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/_archive/src/Components/StatCard.tsx#L53) | Cannot verify next/link#default href, as |
| 9 | `NEXT-LINK-001` | [\_archive/src/app/\_LayoutOutline.tsx:58](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/_archive/src/app/_LayoutOutline.tsx#L58) | Cannot verify next/link#default href, as |
| 10 | `NEXT-LINK-001` | [\_archive/src/app/works/page.tsx:159](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/_archive/src/app/works/page.tsx#L159) | Cannot verify next/link#default href, as |
| 11 | `NEXT-LINK-001` | [app/(site)/services/\[slug\]/page.tsx:90](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/app/%28site%29/services/%5Bslug%5D/page.tsx#L90) | Cannot verify next/link#default href, as |
| 12 | `NEXT-LINK-001` | [app/olympus/(panel)/OlympusNav.tsx:96](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/app/olympus/%28panel%29/OlympusNav.tsx#L96) | Cannot verify next/link#default href, as |
| 13 | `NEXT-LINK-001` | [app/olympus/(panel)/OlympusNav.tsx:153](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/app/olympus/%28panel%29/OlympusNav.tsx#L153) | Cannot verify next/link#default href, as |
| 14 | `NEXT-LINK-001` | [components/layout/Footer.tsx:29](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/layout/Footer.tsx#L29) | Cannot verify next/link#default href, as |
| 15 | `NEXT-LINK-001` | [components/layout/Navbar.tsx:101](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/layout/Navbar.tsx#L101) | Cannot verify next/link#default href, as |
| 16 | `NEXT-LINK-001` | [components/layout/Navbar.tsx:184](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/layout/Navbar.tsx#L184) | Cannot verify next/link#default href, as |
| 17 | `NEXT-LINK-001` | [components/layout/Navbar.tsx:325](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/layout/Navbar.tsx#L325) | Cannot verify next/link#default href, as |
| 18 | `NEXT-LINK-001` | [components/layout/Navbar.tsx:345](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/layout/Navbar.tsx#L345) | Cannot verify next/link#default href, as |
| 19 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/next.config.ts#L1) | Unresolved configuration combination |
| 20 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/next.config.ts#L1) | Unresolved configuration field target |
| 21 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 22 | `NODEMAILER-009` | [lib/mail.ts:11](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/lib/mail.ts#L11) | Cannot verify nodemailer#default.createTransport secure |
| 23 | `RHF-001` | [components/ui/form.tsx:40](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 24 | `RHF-010` | [components/ui/form.tsx:40](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 25 | `RHF-011` | [app/olympus/(panel)/content/\_components/ListInput.tsx:18](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/app/olympus/%28panel%29/content/_components/ListInput.tsx#L18) | Cannot verify react-hook-form#useFieldArray name |
| 26 | `RHF-012` | [app/olympus/(panel)/content/\_components/ImageUpload.tsx:22](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/app/olympus/%28panel%29/content/_components/ImageUpload.tsx#L22) | Cannot verify react-hook-form#useController name |
| 27 | `RHF-012` | [app/olympus/(panel)/content/\_components/PillInput.tsx:9](https://github.com/doxa-innovations/doxa_plc_main_website/blob/447eacf3da3bc878b81024ea17ee2dd0fbd54296/app/olympus/%28panel%29/content/_components/PillInput.tsx#L9) | Cannot verify react-hook-form#useController name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 1 | 77 | 21 | 11 |
| `react` | 19.3.1 | 0 | 98 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 50 | 0 | 0 |
| `react-hook-form` | 7.85.0 | 0 | 24 | 5 | 0 |
| `nodemailer` | 10.6.1 | 0 | 10 | 1 | 9 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 3 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **259** | **27** | **23** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 0 | 1 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 1 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 1 | 0 | 2 | 10 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 75 | 12 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 3 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 35 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 53 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 5 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 3 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 3 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 3 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 3 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 3 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 0 | 1 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 3 | 2 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 17 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 17 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.14.2 (rules cover 17.x), `jose` 5.10.0 (rules cover 6.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@doxa-innovations/watch`, `@gsap/react`, `@hookform/resolvers`, `@payloadcms/db-postgres`, `@payloadcms/next`, `@payloadcms/storage-s3`, `@radix-ui/react-presence`, `@tailwindcss/postcss`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `dotted-map`, `eslint`, `eslint-config-next`, `gsap`, `lucide-react`, `motion`, `next-themes`, `payload`, `radix-ui`, `react-qr-code`, `recharts`, `server-only`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/doxa-innovations/doxa_plc_main_website.git
cd doxa_plc_main_website
git checkout 447eacf3da3bc878b81024ea17ee2dd0fbd54296
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
