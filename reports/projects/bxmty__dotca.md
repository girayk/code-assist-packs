# bxmty/dotca

The scan reported no problems. 21 of the 1,539 checks stayed open.

| | |
|---|---|
| Project | [bxmty/dotca](https://github.com/bxmty/dotca) |
| Commit | [`ea7b059`](https://github.com/bxmty/dotca/tree/ea7b059ad673dad0fd9096ea8cc0025429e14ff8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 358 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,539 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,212 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 306 | The rule does not concern this place or the installed version |
| **Total** | **1,539** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bxmty__dotca.csv](bxmty__dotca.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 2 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/next.config.js#L1) | Unresolved configuration field distDir |
| 3 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/next.config.js#L1) | Unresolved configuration field basePath |
| 4 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/next.config.js#L1) | Unresolved configuration combination |
| 5 | `NEXT-IMAGE-001` | [src/app/components/OptimizedImage.tsx:23](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/app/components/OptimizedImage.tsx#L23) | Cannot verify next/image#default width, height |
| 6 | `NEXT-LINK-001` | [src/app/components/Button.tsx:81](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/app/components/Button.tsx#L81) | Cannot verify next/link#default href, as |
| 7 | `NEXT-LINK-001` | [src/app/components/Button.tsx:101](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/app/components/Button.tsx#L101) | Cannot verify next/link#default href, as |
| 8 | `NEXT-LINK-001` | [src/app/components/Footer.tsx:85](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/app/components/Footer.tsx#L85) | Cannot verify next/link#default href, as |
| 9 | `NEXT-LINK-001` | [src/app/components/Navbar.tsx:75](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/app/components/Navbar.tsx#L75) | Cannot verify next/link#default href, as |
| 10 | `NEXT-LINK-001` | [src/app/components/TextLink.tsx:14](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/app/components/TextLink.tsx#L14) | Cannot verify next/link#default href, as |
| 11 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/next.config.js#L1) | Unresolved configuration combination |
| 12 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/next.config.js#L1) | Unresolved configuration field target |
| 13 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 14 | `RESEND-004` | [src/lib/confirmation-email.ts:95](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/lib/confirmation-email.ts#L95) | Unresolved argument of resend#Resend |
| 15 | `RESEND-004` | [src/lib/notify.ts:77](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/lib/notify.ts#L77) | Unresolved argument of resend#Resend |
| 16 | `RESEND-004` | [src/lib/paid-customer-flag.ts:44](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/lib/paid-customer-flag.ts#L44) | Unresolved argument of resend#Resend |
| 17 | `RESEND-004` | [src/lib/resend-optin.ts:120](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/lib/resend-optin.ts#L120) | Unresolved argument of resend#Resend |
| 18 | `RESEND-008` | [src/lib/paid-customer-flag.ts:55](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/lib/paid-customer-flag.ts#L55) | Cannot verify resend#Resend id, email |
| 19 | `TLR-005` | [src/tests/test-utils.tsx:9](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/tests/test-utils.tsx#L9) | Cannot verify @testing-library/react#render onUncaughtError |
| 20 | `TLR-007` | [src/tests/test-utils.tsx:9](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/tests/test-utils.tsx#L9) | Cannot verify @testing-library/react#render legacyRoot |
| 21 | `TLR-014` | [src/tests/test-utils.tsx:9](https://github.com/bxmty/dotca/blob/ea7b059ad673dad0fd9096ea8cc0025429e14ff8/src/tests/test-utils.tsx#L9) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,024 | 3 | 304 |
| `@testing-library/user-event` | 14.6.8 | 0 | 111 | 0 | 0 |
| `react` | 19.3.1 | 0 | 62 | 0 | 0 |
| `next` | 16.4.5 | 0 | 5 | 13 | 1 |
| `resend` | 6.37.0 | 0 | 5 | 5 | 1 |
| `tailwindcss` | 4.3.4 | 0 | 4 | 0 | 0 |
| `stripe` | 23.1.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,212** | **21** | **306** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 5 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 24 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 29 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 4 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 2 | 0 | 0 |
| [`RESEND-008`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L169-L210) | 0 | 0 | 1 | 0 |
| [`RESEND-010`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92) | 0 | 0 | 0 | 1 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`TAILWIND-001`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838) | 0 | 1 | 0 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 1 | 0 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 303 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 303 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 303 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 70 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 44 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 303 | 1 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 27 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 8 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 18 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 18 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 5 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 5 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 18 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 8 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@playwright/test`, `@sentry/nextjs`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@stryker-mutator/core`, `@stryker-mutator/jest-runner`, `@stryker-mutator/typescript-checker`, `@tailwindcss/postcss`, `@testing-library/jest-dom`, `@types/js-yaml`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `jest`, `jest-environment-jsdom`, `js-yaml`, `libphonenumber-js`, `lighthouse`, `prettier`, `puppeteer-core`, `react-markdown`, `react-phone-input-2`, `remark-gfm`, `typescript`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bxmty/dotca.git
cd dotca
git checkout ea7b059ad673dad0fd9096ea8cc0025429e14ff8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
