# PineaFan/Uni-Leave-booking

The scan reported no problems. 21 of the 1,102 checks stayed open.

| | |
|---|---|
| Project | [PineaFan/Uni-Leave-booking](https://github.com/PineaFan/Uni-Leave-booking) |
| Commit | [`1dbb222`](https://github.com/PineaFan/Uni-Leave-booking/tree/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 115 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,102 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 248 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 833 | The rule does not concern this place or the installed version |
| **Total** | **1,102** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [PineaFan__Uni-Leave-booking.csv](PineaFan__Uni-Leave-booking.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-005` | [src/lib/jwt.ts:33](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/lib/jwt.ts#L33) | Unresolved argument of jose#decodeJwt |
| 2 | `JOSE-011` | [src/lib/jwt.ts:52](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/lib/jwt.ts#L52) | Unresolved argument of jose#SignJWT |
| 3 | `NEXT-BUILD-001` | [next.config.ts:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/next.config.ts#L1) | Alternate command configuration |
| 4 | `NEXT-FETCH-001` | [src/app/(pages)/leave/page.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/%28pages%29/leave/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/(pages)/page.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/%28pages%29/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/account/\[user\]/page.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/account/%5Buser%5D/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/admin/users/page.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/admin/users/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-HEADER-001` | [next.config.ts:12](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/next.config.ts#L12) | Unresolved collection headers |
| 10 | `NEXT-LINK-001` | [src/app/(pages)/insight.tsx:93](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/%28pages%29/insight.tsx#L93) | Cannot verify next/link#default href, as |
| 11 | `NEXT-LINK-001` | [src/app/(pages)/page.tsx:237](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/%28pages%29/page.tsx#L237) | Cannot verify next/link#default href, as |
| 12 | `NEXT-LINK-001` | [src/components/sidebar/highlightedSidebarItem.tsx:21](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/components/sidebar/highlightedSidebarItem.tsx#L21) | Cannot verify next/link#default href, as |
| 13 | `NEXT-LINK-001` | [src/components/ui/button.tsx:137](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/components/ui/button.tsx#L137) | Cannot verify next/link#default href, as |
| 14 | `NEXT-LINK-001` | [src/components/ui/pagination.tsx:37](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/components/ui/pagination.tsx#L37) | Cannot verify next/link#default href, as |
| 15 | `NEXT-RSC-001` | [src/app/(pages)/leave/page.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/%28pages%29/leave/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-RSC-001` | [src/app/(pages)/page.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/%28pages%29/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-RSC-001` | [src/app/account/\[user\]/page.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/account/%5Buser%5D/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-RSC-001` | [src/app/admin/users/page.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/admin/users/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 20 | `RHF-001` | [src/components/ui/form.tsx:30](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/components/ui/form.tsx#L30) | Cannot verify react-hook-form#Controller render |
| 21 | `RHF-010` | [src/components/ui/form.tsx:30](https://github.com/PineaFan/Uni-Leave-booking/blob/1dbb222f9a7f645ded2c7dcf44ea2bd449f28823/src/components/ui/form.tsx#L30) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.12 | 0 | 87 | 17 | 833 |
| `react` | 19.2.7 | 0 | 148 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 10 | 0 | 0 |
| `jose` | 6.2.3 | 0 | 3 | 2 | 0 |
| `react-hook-form` | 7.81.0 | 0 | 0 | 2 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `express` | 4.22.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **248** | **21** | **833** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 10 | 0 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 26 | 0 | 383 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 6 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 1 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 409 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 14 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 5 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 2 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 25 | 5 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 8 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 56 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 32 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 50 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.2 (rules cover 5.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 119 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@andreasnicolaou/country-kit`, `@eslint/eslintrc`, `@hookform/resolvers`, `@js-temporal/polyfill`, `@lexical/react`, `@next/eslint-plugin-next`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dismissable-layer`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-tooltip`, `@react-three/drei`, `@react-three/fiber`, `@sgratzl/chartjs-chart-boxplot`, `@tailwindcss/postcss`, `@types/async`, `@types/bcrypt`, `@types/bun`, `@types/express`, `@types/formidable`, `@types/humanize-duration`, `@types/jest`, `@types/lodash`, `@types/node`, `@types/node-cron`, `@types/node-notifier`, `@types/react`, `@types/react-dom`, `@types/three`, `@types/tmp`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/analytics`, `@zip.js/zip.js`, `async`, `autoprefixer`, `baseline-browser-mapping`, `bcrypt`, `chart.js`, `chartjs-plugin-annotation`, `class-variance-authority`, `clsx`, `cmdk`, `csv-parse`, `docx`, `drizzle-kit`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-react-hooks`, `fast-csv`, `fast-xml-parser`, `framer-motion`, `fuse.js`, `geist`, `humanize-duration`, `ip-cidr`, `jest`, `lexical`, `lexical-beautiful-mentions`, `lodash`, `lucide-react`, `mime`, `moment`, `next-qrcode`, `next-themes`, `node-cache`, `node-cron`, `node-notifier`, `node-ssh`, `node-xlsx`, `nuqs`, `open`, `ora`, `postcss`, `postcss-import`, `postgres`, `prettier`, `radix-ui`, `react-chartjs-2`, `react-day-picker`, `react-dropzone`, `react-error-boundary`, `react-rewards`, `react-smooth-collapse`, `react-use`, `reactflow`, `shadcn`, `sharp`, `snake-game-react`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `temp`, `three`, `tmp`, `tw-animate-css`, `typescript`, `typescript-eslint`, `use-debounce`, `uuid`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PineaFan/Uni-Leave-booking.git
cd Uni-Leave-booking
git checkout 1dbb222f9a7f645ded2c7dcf44ea2bd449f28823
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
