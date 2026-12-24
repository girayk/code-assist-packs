# Christian-dev2024/e-commerce_app

The scan reported no problems. 24 of the 598 checks stayed open.

| | |
|---|---|
| Project | [Christian-dev2024/e-commerce_app](https://github.com/Christian-dev2024/e-commerce_app) |
| Commit | [`267c139`](https://github.com/Christian-dev2024/e-commerce_app/tree/267c139aa782095fca7b17da336953154e854995) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 107 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 598 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 199 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 375 | The rule does not concern this place or the installed version |
| **Total** | **598** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Christian-dev2024__e-commerce_app.csv](Christian-dev2024__e-commerce_app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 10 | Another function builds it. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [controllers/controller.auth/connexionVendeur.ts:35](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/controller.auth/connexionVendeur.ts#L35) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 2 | `AXIOS-007` | [controllers/controller.auth/submitformconnxion.ts:35](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/controller.auth/submitformconnxion.ts#L35) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 3 | `AXIOS-007` | [controllers/produit.controller/submitAddProduit.ts:26](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/produit.controller/submitAddProduit.ts#L26) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 4 | `AXIOS-007` | [controllers/shop.controller/createShop.ts:27](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/shop.controller/createShop.ts#L27) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 5 | `AXIOS-010` | [controllers/controller.auth/connexionVendeur.ts:35](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/controller.auth/connexionVendeur.ts#L35) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 6 | `AXIOS-010` | [controllers/controller.auth/submitformconnxion.ts:35](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/controller.auth/submitformconnxion.ts#L35) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 7 | `AXIOS-010` | [controllers/produit.controller/submitAddProduit.ts:26](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/produit.controller/submitAddProduit.ts#L26) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 8 | `AXIOS-010` | [controllers/shop.controller/createShop.ts:27](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/shop.controller/createShop.ts#L27) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 9 | `AXIOS-013` | [controllers/controller.auth/connexionVendeur.ts:35](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/controller.auth/connexionVendeur.ts#L35) | Cannot verify axios#default.post validateStatus |
| 10 | `AXIOS-013` | [controllers/controller.auth/submitformconnxion.ts:35](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/controller.auth/submitformconnxion.ts#L35) | Cannot verify axios#default.post validateStatus |
| 11 | `AXIOS-013` | [controllers/produit.controller/submitAddProduit.ts:26](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/produit.controller/submitAddProduit.ts#L26) | Cannot verify axios#default.post validateStatus |
| 12 | `AXIOS-013` | [controllers/shop.controller/createShop.ts:27](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/shop.controller/createShop.ts#L27) | Cannot verify axios#default.post validateStatus |
| 13 | `JOSE-004` | [controllers/controller.auth/jose.ts:21](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/controllers/controller.auth/jose.ts#L21) | Unresolved argument of jose#CompactEncrypt |
| 14 | `NEXT-HANDLER-001` | [app/api/add-produit/route.ts:9](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/add-produit/route.ts#L9) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/auth/add-user/route.ts:6](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/auth/add-user/route.ts#L6) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/auth/check/route.ts:6](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/auth/check/route.ts#L6) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/auth/connexion-vendeur/route.ts:6](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/auth/connexion-vendeur/route.ts#L6) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [app/api/auth/connexion/route.ts:6](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/auth/connexion/route.ts#L6) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/create-shop/route.ts:8](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/create-shop/route.ts#L8) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/get-produit-client/route.ts:5](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/get-produit-client/route.ts#L5) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [app/api/get-produit-forStore/route.ts:7](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/get-produit-forStore/route.ts#L7) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [app/api/imageKit-upload-img/route.ts:3](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/imageKit-upload-img/route.ts#L3) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [app/api/mise-en-vente/\[id\]/route.ts:6](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/api/mise-en-vente/%5Bid%5D/route.ts#L6) | Unresolved result flow for PUT |
| 24 | `NEXT-IMAGE-001` | [app/components/vendeur/shop/formInfoShop.tsx:91](https://github.com/Christian-dev2024/e-commerce_app/blob/267c139aa782095fca7b17da336953154e854995/app/components/vendeur/shop/formInfoShop.tsx#L91) | Cannot verify next/image#default width, height |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.3.3 | 0 | 150 | 11 | 361 |
| `axios` | 1.9.0 | 0 | 16 | 12 | 12 |
| `react` | 19.1.0 | 0 | 22 | 0 | 0 |
| `zustand` | 5.0.5 | 0 | 10 | 0 | 0 |
| `jose` | 6.0.11 | 0 | 1 | 1 | 0 |
| `mongoose` | 8.16.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **199** | **24** | **375** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 10 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 4 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 3 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 4 | 3 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 4 | 3 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 117 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 26 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 117 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 26 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 0 | 13 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 16 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 10 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 22 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 35 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 17 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 24 | 0 | 13 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 27 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 15 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 5 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `mongoose` 8.16.0 (rules cover 9.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@imagekit/next`, `@types/bootstrap`, `@types/node`, `@types/react`, `@types/react-dom`, `bcrypt`, `bootstrap`, `bootstrap-icons`, `browser-image-compression`, `firebase`, `framer-motion`, `gsap`, `react-bits`, `react-icons`, `react-simple-rotating-text`, `react-toastify`, `swiper`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Christian-dev2024/e-commerce_app.git
cd e-commerce_app
git checkout 267c139aa782095fca7b17da336953154e854995
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
