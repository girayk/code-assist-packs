# CyranoB/mtl-gourmet-burger

The scan reported no problems. 21 of the 607 checks stayed open.

| | |
|---|---|
| Project | [CyranoB/mtl-gourmet-burger](https://github.com/CyranoB/mtl-gourmet-burger), "Firebase-native Next.js 15 SaaS boilerplate for service marketplaces and appointment booking" |
| Commit | [`cd2d341`](https://github.com/CyranoB/mtl-gourmet-burger/tree/cd2d341c0a4c94f98536b7d305e925ed08cce48d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 105 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 607 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 169 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 417 | The rule does not concern this place or the installed version |
| **Total** | **607** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CyranoB__mtl-gourmet-burger.csv](CyranoB__mtl-gourmet-burger.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 7 | Another function builds it. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [src/app/api/auth/session-login/route.ts:4](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/app/api/auth/session-login/route.ts#L4) | Unresolved result flow for POST |
| 2 | `NEXT-HANDLER-001` | [src/app/api/auth/session-logout/route.ts:3](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/app/api/auth/session-logout/route.ts#L3) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [src/app/api/stripe/create-checkout/route.ts:8](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/app/api/stripe/create-checkout/route.ts#L8) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/stripe/create-portal/route.ts:7](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/app/api/stripe/create-portal/route.ts#L7) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [src/app/api/subscription/route.ts:5](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/app/api/subscription/route.ts#L5) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [src/app/api/waiting-list/route.ts:4](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/app/api/waiting-list/route.ts#L4) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/webhook/stripe/route.ts:9](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/app/api/webhook/stripe/route.ts#L9) | Unresolved result flow for POST |
| 8 | `NEXT-IMAGE-001` | [src/components/ButtonSignin.tsx:41](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/ButtonSignin.tsx#L41) | Cannot verify next/image#default width, height |
| 9 | `NEXT-IMAGE-001` | [src/components/Comparison.tsx:107](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/Comparison.tsx#L107) | Cannot verify next/image#default width, height |
| 10 | `NEXT-IMAGE-001` | [src/components/Comparison.tsx:114](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/Comparison.tsx#L114) | Cannot verify next/image#default width, height |
| 11 | `NEXT-IMAGE-001` | [src/components/Features.tsx:173](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/Features.tsx#L173) | Cannot verify next/image#default width, height |
| 12 | `NEXT-IMAGE-001` | [src/components/Hero.tsx:40](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/Hero.tsx#L40) | Cannot verify next/image#default width, height |
| 13 | `NEXT-IMAGE-001` | [src/components/Hero.tsx:116](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/Hero.tsx#L116) | Cannot verify next/image#default width, height |
| 14 | `NEXT-IMAGE-001` | [src/components/Hero.tsx:125](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/Hero.tsx#L125) | Cannot verify next/image#default width, height |
| 15 | `NEXT-IMAGE-001` | [src/components/WaitingListHero.tsx:43](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/WaitingListHero.tsx#L43) | Cannot verify next/image#default width, height |
| 16 | `NEXT-IMAGE-001` | [src/components/WaitingListHero.tsx:191](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/WaitingListHero.tsx#L191) | Cannot verify next/image#default width, height |
| 17 | `NEXT-IMAGE-001` | [src/components/WaitingListHero.tsx:199](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/WaitingListHero.tsx#L199) | Cannot verify next/image#default width, height |
| 18 | `NEXT-IMAGE-001` | [src/components/logo.tsx:8](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/logo.tsx#L8) | Cannot verify next/image#default width, height |
| 19 | `NEXT-LINK-001` | [src/components/Footer.tsx:98](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/Footer.tsx#L98) | Cannot verify next/link#default href, as |
| 20 | `NEXT-LINK-001` | [src/components/nav-links.tsx:59](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/components/nav-links.tsx#L59) | Cannot verify next/link#default href, as |
| 21 | `RESEND-004` | [src/libs/resend.ts:13](https://github.com/CyranoB/mtl-gourmet-burger/blob/cd2d341c0a4c94f98536b7d305e925ed08cce48d/src/libs/resend.ts#L13) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.12 | 0 | 114 | 20 | 411 |
| `react` | 19.2.4 | 0 | 54 | 0 | 0 |
| `stripe` | 16.12.0 | 0 | 0 | 0 | 6 |
| `resend` | 6.9.3 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **169** | **21** | **417** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 164 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 16 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 164 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 6 | 0 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 0 | 3 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 7 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 11 | 10 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 13 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 52 | 0 | 3 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 18 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 31 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 16.12.0 (rules cover 23.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@radix-ui/react-accordion`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tooltip`, `@react-email/components`, `@stripe/stripe-js`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `autoprefixer`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `firebase`, `firebase-admin`, `lucide-react`, `next-themes`, `postcss`, `react-email`, `react-hot-toast`, `react-tooltip`, `sass`, `tailwind-merge`, `tailwindcss-animate`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CyranoB/mtl-gourmet-burger.git
cd mtl-gourmet-burger
git checkout cd2d341c0a4c94f98536b7d305e925ed08cce48d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
