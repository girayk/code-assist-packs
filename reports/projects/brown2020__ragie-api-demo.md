# brown2020/ragie-api-demo

The scan reported no problems. 20 of the 550 checks stayed open.

| | |
|---|---|
| Project | [brown2020/ragie-api-demo](https://github.com/brown2020/ragie-api-demo) |
| Commit | [`7f8c995`](https://github.com/brown2020/ragie-api-demo/tree/7f8c9954bd5ea25c30b875515adb2818b1ff306d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 90 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 550 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 137 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 393 | The rule does not concern this place or the installed version |
| **Total** | **550** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [brown2020__ragie-api-demo.csv](brown2020__ragie-api-demo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AI-SDK-009` | [src/actions/generateActions.ts:72](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/actions/generateActions.ts#L72) | Cannot verify ai#streamText prompt, messages |
| 2 | `NEXT-HANDLER-001` | [src/app/api/search/ask/route.ts:7](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/search/ask/route.ts#L7) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [src/app/api/search/index/route.ts:7](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/search/index/route.ts#L7) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/search/status/route.ts:7](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/search/status/route.ts#L7) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [src/app/api/stripe/webhook/route.ts:19](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/stripe/webhook/route.ts#L19) | Unresolved result flow for POST |
| 6 | `NEXT-HEADER-001` | [next.config.mjs:54](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/next.config.mjs#L54) | Unresolved collection headers |
| 7 | `NEXT-IMAGE-001` | [src/components/Header.tsx:77](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/components/Header.tsx#L77) | Cannot verify next/image#default width, height |
| 8 | `NEXT-IMAGE-001` | [src/components/HomeMain.tsx:37](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/components/HomeMain.tsx#L37) | Cannot verify next/image#default width, height |
| 9 | `NEXT-IMAGE-001` | [src/components/ProfileComponent.tsx:20](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/components/ProfileComponent.tsx#L20) | Cannot verify next/image#default width, height |
| 10 | `NEXT-ISR-001` | [src/app/api/search/ask/route.ts:7](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/search/ask/route.ts#L7) | Unsupported invocation path |
| 11 | `NEXT-ISR-001` | [src/app/api/search/index/route.ts:7](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/search/index/route.ts#L7) | Unsupported invocation path |
| 12 | `NEXT-ISR-001` | [src/app/api/search/status/route.ts:7](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/search/status/route.ts#L7) | Unsupported invocation path |
| 13 | `NEXT-ISR-001` | [src/app/api/stripe/webhook/route.ts:19](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/stripe/webhook/route.ts#L19) | Unresolved invocation target |
| 14 | `OPENAI-008` | [src/lib/openai-search.ts:529](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/lib/openai-search.ts#L529) | Unresolved argument of openai#default |
| 15 | `OPENAI-011` | [src/lib/openai-search.ts:557](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/lib/openai-search.ts#L557) | Cannot verify openai#default include, include_obfuscation, starting_after, stream, betas, after, before, limit, order |
| 16 | `PLAYWRIGHT-005` | [scripts/preview-smoke-ui.mjs:65](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/scripts/preview-smoke-ui.mjs#L65) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 17 | `STRIPE-002` | [src/lib/payments.ts:34](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/lib/payments.ts#L34) | Unresolved argument of stripe#default |
| 18 | `STRIPE-011` | [src/app/api/stripe/webhook/route.ts:36](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/stripe/webhook/route.ts#L36) | Unresolved argument of stripe#default |
| 19 | `STRIPE-012` | [src/app/api/stripe/webhook/route.ts:36](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/stripe/webhook/route.ts#L36) | Unresolved argument of stripe#default |
| 20 | `STRIPE-013` | [src/app/api/stripe/webhook/route.ts:36](https://github.com/brown2020/ragie-api-demo/blob/7f8c9954bd5ea25c30b875515adb2818b1ff306d/src/app/api/stripe/webhook/route.ts#L36) | Unresolved argument of stripe#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.1 | 0 | 91 | 12 | 382 |
| `react` | 19.3.1 | 0 | 27 | 0 | 0 |
| `openai` | 7.71.0 | 0 | 2 | 2 | 6 |
| `playwright` | 1.65.2 | 0 | 6 | 1 | 3 |
| `stripe` | 23.3.0 | 0 | 4 | 4 | 2 |
| `zustand` | 5.1.0 | 0 | 6 | 0 | 0 |
| `ai` | 7.1.3 | 0 | 0 | 1 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **137** | **20** | **393** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 7 | 0 | 162 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 12 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 169 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 14 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 7 | 0 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 13 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 9 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 29 | 0 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 13 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 6 |
| [`OPENAI-008`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L676-L681) | 0 | 0 | 1 | 0 |
| [`OPENAI-011`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/query-request-options.ts#L49-L72) | 0 | 0 | 1 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 1 | 3 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 1 | 0 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss`, `vite`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/rsc`, `@ai-sdk/xai`, `@eslint/compat`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/node`, `@types/react`, `@types/react-dom`, `cookies-next`, `eslint`, `eslint-config-next`, `eslint-plugin-react-hooks`, `firebase`, `firebase-admin`, `lucide-react`, `postcss`, `react-dropzone`, `react-hot-toast`, `react-markdown`, `react-spinners`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/brown2020/ragie-api-demo.git
cd ragie-api-demo
git checkout 7f8c9954bd5ea25c30b875515adb2818b1ff306d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
