# howion/anatolia-19th

The scan reported no problems. 40 of the 203 checks stayed open.

| | |
|---|---|
| Project | [howion/anatolia-19th](https://github.com/howion/anatolia-19th) |
| Commit | [`8e14864`](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 203 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 159 | The rule does not concern this place or the installed version |
| **Total** | **203** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [howion__anatolia-19th.csv](howion__anatolia-19th.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 18 | For example, a function builds the configuration. |
| No separate reason recorded | 10 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/next.config.ts#L1))
- No verified release binding for react (missing lock evidence for react)
- No verified release binding for react-dom (missing lock evidence for react-dom)

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/map-for-lazyload.tsx:391](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/components/map-for-lazyload.tsx#L391) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [pages/index.tsx:255](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L255) | A condition decides whether date-fns#format runs |
| 3 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 4 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/next.config.ts#L1) | Unresolved configuration field distDir |
| 5 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/next.config.ts#L1) | Unresolved configuration field basePath |
| 6 | `NEXT-DYN-001` | [pages/map/\[name\].tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/map/%5Bname%5D.tsx#L1) | - |
| 7 | `NEXT-DYN-002` | [pages/map/\[name\].tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/map/%5Bname%5D.tsx#L1) | - |
| 8 | `NEXT-DYN-003` | [pages/map/\[name\].tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/map/%5Bname%5D.tsx#L1) | - |
| 9 | `NEXT-EXPORT-API` | [pages/api/contact.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/api/contact.ts#L1) | Unresolved configuration field output |
| 10 | `NEXT-EXPORT-API` | [pages/api/map/feature/\[id\].ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/api/map/feature/%5Bid%5D.ts#L1) | Unresolved configuration field output |
| 11 | `NEXT-EXPORT-API` | [pages/api/map/feature/search.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/api/map/feature/search.ts#L1) | Unresolved configuration field output |
| 12 | `NEXT-EXPORT-API` | [pages/api/map/index.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/api/map/index.ts#L1) | Unresolved configuration field output |
| 13 | `NEXT-EXPORT-API` | [pages/api/test/index.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/api/test/index.ts#L1) | Unresolved configuration field output |
| 14 | `NEXT-EXPORT-SSR` | [pages/404.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/404.tsx#L1) | Unresolved configuration field output |
| 15 | `NEXT-EXPORT-SSR` | [pages/bursa-hayalet-yapilar.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/bursa-hayalet-yapilar.tsx#L1) | Unresolved configuration field output |
| 16 | `NEXT-EXPORT-SSR` | [pages/graphs.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/graphs.tsx#L1) | Unresolved configuration field output |
| 17 | `NEXT-EXPORT-SSR` | [pages/index.tsx:131](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L131) | Unresolved configuration field output |
| 18 | `NEXT-EXPORT-SSR` | [pages/map/\[name\].tsx:13](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/map/%5Bname%5D.tsx#L13) | Unresolved configuration field output |
| 19 | `NEXT-EXPORT-SSR` | [pages/sources.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/sources.tsx#L1) | Unresolved configuration field output |
| 20 | `NEXT-EXPORT-SSR` | [pages/submit-data.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/submit-data.tsx#L1) | Unresolved configuration field output |
| 21 | `NEXT-IMAGE-001` | [components/header.tsx:19](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/components/header.tsx#L19) | Cannot verify next/image#default width, height |
| 22 | `NEXT-IMAGE-001` | [pages/index.tsx:78](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L78) | Cannot verify next/image#default width, height |
| 23 | `NEXT-IMAGE-001` | [pages/index.tsx:217](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L217) | Cannot verify next/image#default width, height |
| 24 | `NEXT-IMAGE-001` | [pages/index.tsx:224](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L224) | Cannot verify next/image#default width, height |
| 25 | `NEXT-IMAGE-001` | [pages/index.tsx:225](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L225) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [pages/index.tsx:226](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L226) | Cannot verify next/image#default width, height |
| 27 | `NEXT-IMAGE-001` | [pages/index.tsx:227](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L227) | Cannot verify next/image#default width, height |
| 28 | `NEXT-IMAGE-001` | [pages/sources.tsx:45](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/sources.tsx#L45) | Cannot verify next/image#default width, height |
| 29 | `NEXT-LINK-001` | [components/anchor.tsx:17](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/components/anchor.tsx#L17) | Cannot verify next/link#default href, as |
| 30 | `NEXT-LINK-001` | [components/footer.tsx:12](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/components/footer.tsx#L12) | Cannot verify next/link#default href, as |
| 31 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/next.config.ts#L1) | Unresolved configuration combination |
| 32 | `NEXT-PAGES-001` | [pages/404.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/404.tsx#L1) | - |
| 33 | `NEXT-PAGES-001` | [pages/bursa-hayalet-yapilar.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/bursa-hayalet-yapilar.tsx#L1) | - |
| 34 | `NEXT-PAGES-001` | [pages/graphs.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/graphs.tsx#L1) | - |
| 35 | `NEXT-PAGES-001` | [pages/index.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/index.tsx#L1) | - |
| 36 | `NEXT-PAGES-001` | [pages/map/\[name\].tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/map/%5Bname%5D.tsx#L1) | - |
| 37 | `NEXT-PAGES-001` | [pages/sources.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/sources.tsx#L1) | - |
| 38 | `NEXT-PAGES-001` | [pages/submit-data.tsx:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/pages/submit-data.tsx#L1) | - |
| 39 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/next.config.ts#L1) | Unresolved configuration field target |
| 40 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/howion/anatolia-19th/blob/8e148643f4b9bab6e7d9706fe197b71c89859b72/next.config.ts#L1) | Unresolved configuration field transpilePackages |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.3.2 | 0 | 0 | 38 | 140 |
| `nodemailer` | 7.0.13 | 0 | 0 | 0 | 9 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 7 |
| `axios` | 1.18.1 | 0 | 4 | 0 | 3 |
| `date-fns` | 4.4.0 | 0 | 0 | 2 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4** | **40** | **159** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 65 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 65 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 1 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 1 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 5 | 0 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 7 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 8 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 7 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `nodemailer` 7.0.13 (rules cover 10.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@google-cloud/language`, `@next/bundle-analyzer`, `@prisma/studio`, `@types/bun`, `@types/cli-progress`, `@types/lodash`, `@types/mapbox-gl`, `@types/markdown-it`, `@types/next-pwa`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@watergis/mapbox-gl-export`, `cheet.js`, `cli-progress`, `dotenv`, `es-toolkit`, `flexboxgrid`, `googleapis`, `mapbox-gl`, `mapbox-gl-controls`, `markdown-it`, `modern-normalize`, `next-plugin-preact`, `next-pwa`, `next-seo`, `nextjs-cors`, `patch-package`, `preact`, `preact-render-to-string`, `prettier`, `prisma`, `react-fullscreen-loading`, `react-locomotive-scroll`, `react-spinners`, `react-ssr-prepass`, `react-toastify`, `reactflow`, `read-excel-file`, `rooks`, `sass`, `sharp`, `simple-icons`, `slugify`, `terser`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/howion/anatolia-19th.git
cd anatolia-19th
git checkout 8e148643f4b9bab6e7d9706fe197b71c89859b72
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
