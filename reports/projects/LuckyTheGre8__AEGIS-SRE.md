# LuckyTheGre8/AEGIS-SRE

The scan reported no problems. 28 of the 627 checks stayed open.

| | |
|---|---|
| Project | [LuckyTheGre8/AEGIS-SRE](https://github.com/LuckyTheGre8/AEGIS-SRE) |
| Commit | [`bf311c7`](https://github.com/LuckyTheGre8/AEGIS-SRE/tree/bf311c732df87b24b610ebb9e8d9cc058cac3f64) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 68 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 627 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 281 | The code follows the rule |
| Open | 28 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 318 | The rule does not concern this place or the installed version |
| **Total** | **627** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LuckyTheGre8__AEGIS-SRE.csv](LuckyTheGre8__AEGIS-SRE.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 15 | Another function builds it. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **28** | |

<details>
<summary>All 28 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [app/api/health/route.ts:7](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/health/route.ts#L7) | Unresolved result for GET |
| 2 | `NEXT-HANDLER-001` | [app/api/investigate/route.ts:16](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/investigate/route.ts#L16) | Unresolved result for GET |
| 3 | `NEXT-HANDLER-001` | [app/api/investigate/route.ts:18](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/investigate/route.ts#L18) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [app/api/payments/cancel/route.ts:4](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/cancel/route.ts#L4) | Unresolved entry POST |
| 5 | `NEXT-HANDLER-001` | [app/api/payments/capture/route.ts:4](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/capture/route.ts#L4) | Unresolved entry POST |
| 6 | `NEXT-HANDLER-001` | [app/api/payments/create/route.ts:4](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/create/route.ts#L4) | Unresolved entry POST |
| 7 | `NEXT-HANDLER-001` | [app/api/payments/investigate/route.ts:5](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/investigate/route.ts#L5) | Unresolved entry POST |
| 8 | `NEXT-HANDLER-001` | [app/api/payments/status/route.ts:4](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/status/route.ts#L4) | Unresolved entry GET |
| 9 | `NEXT-HANDLER-001` | [app/api/sandbox/smoke/route.ts:17](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/sandbox/smoke/route.ts#L17) | Unresolved result for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/sandbox/smoke/route.ts:20](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/sandbox/smoke/route.ts#L20) | Unresolved result flow for POST |
| 11 | `NEXT-ISR-001` | [app/api/health/route.ts:6](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/health/route.ts#L6) | Unsupported invocation expression |
| 12 | `NEXT-ISR-001` | [app/api/investigate/route.ts:16](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/investigate/route.ts#L16) | Unresolved invocation target |
| 13 | `NEXT-ISR-001` | [app/api/investigate/route.ts:18](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/investigate/route.ts#L18) | Unresolved invocation target |
| 14 | `NEXT-ISR-001` | [app/api/payments/cancel/route.ts:4](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/cancel/route.ts#L4) | Unresolved entry POST |
| 15 | `NEXT-ISR-001` | [app/api/payments/capture/route.ts:4](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/capture/route.ts#L4) | Unresolved entry POST |
| 16 | `NEXT-ISR-001` | [app/api/payments/create/route.ts:4](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/create/route.ts#L4) | Unresolved entry POST |
| 17 | `NEXT-ISR-001` | [app/api/payments/investigate/route.ts:5](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/investigate/route.ts#L5) | Unresolved entry POST |
| 18 | `NEXT-ISR-001` | [app/api/payments/status/route.ts:4](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/payments/status/route.ts#L4) | Unresolved entry GET |
| 19 | `NEXT-ISR-001` | [app/api/sandbox/smoke/route.ts:16](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/sandbox/smoke/route.ts#L16) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [app/api/sandbox/smoke/route.ts:20](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/app/api/sandbox/smoke/route.ts#L20) | Unresolved invocation target |
| 21 | `REACT-013` | [components/InvestigationWorkspace.tsx:35](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/components/InvestigationWorkspace.tsx#L35) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-013` | [components/InvestigationWorkspace.tsx:40](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/components/InvestigationWorkspace.tsx#L40) | Unresolved argument of react#useSyncExternalStore |
| 23 | `REACT-013` | [components/RemediationPayment.tsx:14](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/components/RemediationPayment.tsx#L14) | Unresolved argument of react#useSyncExternalStore |
| 24 | `REACT-014` | [components/InvestigationWorkspace.tsx:35](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/components/InvestigationWorkspace.tsx#L35) | Unresolved argument of react#useSyncExternalStore |
| 25 | `REACT-014` | [components/InvestigationWorkspace.tsx:40](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/components/InvestigationWorkspace.tsx#L40) | Unresolved argument of react#useSyncExternalStore |
| 26 | `REACT-014` | [components/RemediationPayment.tsx:14](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/components/RemediationPayment.tsx#L14) | Unresolved argument of react#useSyncExternalStore |
| 27 | `STRIPE-002` | [lib/payments/stripe.ts:15](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/lib/payments/stripe.ts#L15) | Unresolved argument of stripe#default |
| 28 | `STRIPE-018` | [lib/payments/stripe.ts:18](https://github.com/LuckyTheGre8/AEGIS-SRE/blob/bf311c732df87b24b610ebb9e8d9cc058cac3f64/lib/payments/stripe.ts#L18) | Cannot verify stripe#default payment_method_types |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.2 | 0 | 57 | 20 | 317 |
| `zod` | 4.6.7 | 0 | 208 | 0 | 0 |
| `react` | 19.3.1 | 0 | 10 | 6 | 0 |
| `stripe` | 23.0.0 | 0 | 6 | 2 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **281** | **28** | **318** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 142 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 9 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 142 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 10 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 10 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 41 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 10 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 3 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 1 | 0 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 1 | 0 |
| [`STRIPE-019`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 26 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 28 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 19 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 131 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nodeops-createos/sandbox`, `@stripe/stripe-js`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `acorn`, `eslint`, `eslint-config-next`, `lucide-react`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LuckyTheGre8/AEGIS-SRE.git
cd AEGIS-SRE
git checkout bf311c732df87b24b610ebb9e8d9cc058cac3f64
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
