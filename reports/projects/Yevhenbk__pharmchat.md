# Yevhenbk/pharmchat

The scan reported no problems. 55 of the 2,374 checks stayed open.

| | |
|---|---|
| Project | [Yevhenbk/pharmchat](https://github.com/Yevhenbk/pharmchat) |
| Commit | [`5488979`](https://github.com/Yevhenbk/pharmchat/tree/54889796da5b75d2a45b8000152e41d66a5563fb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 355 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,374 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 994 | The code follows the rule |
| Open | 55 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,325 | The rule does not concern this place or the installed version |
| **Total** | **2,374** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Yevhenbk__pharmchat.csv](Yevhenbk__pharmchat.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 36 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 10 | Another function builds it. |
| The call cannot be followed | 6 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **55** | |

<details>
<summary>All 55 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [app/components/blocks/onboarding/slide-1/slide-1.tsx:10](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/onboarding/slide-1/slide-1.tsx#L10) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [app/components/blocks/onboarding/slide-2/slide-2.tsx:10](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/onboarding/slide-2/slide-2.tsx#L10) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [app/components/blocks/onboarding/slide-3/slide-3.tsx:10](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/onboarding/slide-3/slide-3.tsx#L10) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [app/components/blocks/onboarding/slide-4/slide-4.tsx:11](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/onboarding/slide-4/slide-4.tsx#L11) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [app/hooks/use-onboarding-animation.ts:53](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/hooks/use-onboarding-animation.ts#L53) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [app/login/onboarding.tsx:13](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/login/onboarding.tsx#L13) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [utilities/animations.ts:6](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/animations.ts#L6) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:6](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L6) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:7](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L7) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:9](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L9) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:10](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L10) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:11](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L11) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:23](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L23) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:33](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L33) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:36](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L36) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:37](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L37) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:44](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L44) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [utilities/onboarding-timeline.ts:54](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L54) | Conditional module reachability |
| 19 | `NEXT-CACHE-001` | [app/components/blocks/onboarding/slide-1/slide-1.tsx:10](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/onboarding/slide-1/slide-1.tsx#L10) | Conditional module reachability |
| 20 | `NEXT-CACHE-001` | [app/components/blocks/onboarding/slide-2/slide-2.tsx:10](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/onboarding/slide-2/slide-2.tsx#L10) | Conditional module reachability |
| 21 | `NEXT-CACHE-001` | [app/components/blocks/onboarding/slide-3/slide-3.tsx:10](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/onboarding/slide-3/slide-3.tsx#L10) | Conditional module reachability |
| 22 | `NEXT-CACHE-001` | [app/components/blocks/onboarding/slide-4/slide-4.tsx:11](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/onboarding/slide-4/slide-4.tsx#L11) | Conditional module reachability |
| 23 | `NEXT-CACHE-001` | [app/hooks/use-onboarding-animation.ts:53](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/hooks/use-onboarding-animation.ts#L53) | Conditional module reachability |
| 24 | `NEXT-CACHE-001` | [app/login/onboarding.tsx:13](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/login/onboarding.tsx#L13) | Conditional module reachability |
| 25 | `NEXT-CACHE-001` | [utilities/animations.ts:6](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/animations.ts#L6) | Conditional module reachability |
| 26 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:6](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L6) | Conditional module reachability |
| 27 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:7](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L7) | Conditional module reachability |
| 28 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:9](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L9) | Conditional module reachability |
| 29 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:10](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L10) | Conditional module reachability |
| 30 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:11](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L11) | Conditional module reachability |
| 31 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:23](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L23) | Conditional module reachability |
| 32 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:33](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L33) | Conditional module reachability |
| 33 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:36](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L36) | Conditional module reachability |
| 34 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:37](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L37) | Conditional module reachability |
| 35 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:44](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L44) | Conditional module reachability |
| 36 | `NEXT-CACHE-001` | [utilities/onboarding-timeline.ts:54](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/utilities/onboarding-timeline.ts#L54) | Conditional module reachability |
| 37 | `NEXT-HANDLER-001` | [app/api/analyze-action-emails/route.ts:17](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/analyze-action-emails/route.ts#L17) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:96](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/auth/%5B...nextauth%5D/route.ts#L96) | Unresolved entry GET |
| 39 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:96](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/auth/%5B...nextauth%5D/route.ts#L96) | Unresolved entry POST |
| 40 | `NEXT-HANDLER-001` | [app/api/emails/route.ts:8](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/emails/route.ts#L8) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [app/api/mira-chat/route.ts:49](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/mira-chat/route.ts#L49) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [app/api/parse-supplier-emails/route.ts:9](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/parse-supplier-emails/route.ts#L9) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [app/api/send-po/route.ts:89](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/send-po/route.ts#L89) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [app/api/shortages/route.ts:5](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/shortages/route.ts#L5) | Unresolved result flow for GET |
| 45 | `NEXT-IMAGE-001` | [app/components/blocks/sidebar/sidebar.tsx:55](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/components/blocks/sidebar/sidebar.tsx#L55) | Cannot verify next/image#default width, height |
| 46 | `NEXT-ISR-001` | [app/api/analyze-action-emails/route.ts:17](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/analyze-action-emails/route.ts#L17) | Unsupported invocation path |
| 47 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:96](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/auth/%5B...nextauth%5D/route.ts#L96) | Unresolved entry GET |
| 48 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:96](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/auth/%5B...nextauth%5D/route.ts#L96) | Unresolved entry POST |
| 49 | `NEXT-ISR-001` | [app/api/emails/route.ts:8](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/emails/route.ts#L8) | Unsupported invocation path |
| 50 | `NEXT-ISR-001` | [app/api/mira-chat/route.ts:49](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/mira-chat/route.ts#L49) | Unsupported invocation path |
| 51 | `NEXT-ISR-001` | [app/api/parse-supplier-emails/route.ts:9](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/parse-supplier-emails/route.ts#L9) | Unsupported invocation path |
| 52 | `NEXT-ISR-001` | [app/api/send-po/route.ts:89](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/send-po/route.ts#L89) | Unsupported invocation path |
| 53 | `NEXT-ISR-001` | [app/api/shortages/route.ts:5](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/shortages/route.ts#L5) | Unresolved invocation target |
| 54 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:94](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/app/api/auth/%5B...nextauth%5D/route.ts#L94) | Cannot verify next-auth#default providers |
| 55 | `NEXTAUTH-003` | [proxy.ts:8](https://github.com/Yevhenbk/pharmchat/blob/54889796da5b75d2a45b8000152e41d66a5563fb/proxy.ts#L8) | Cannot verify next-auth/jwt#getToken req |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 843 | 0 | 281 |
| `next` | 16.1.6 | 0 | 45 | 53 | 1,022 |
| `react` | 19.2.3 | 0 | 91 | 0 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 22 |
| `zustand` | 5.0.11 | 0 | 11 | 0 | 0 |
| `next-auth` | 4.24.13 | 0 | 4 | 2 | 0 |
| `playwright` | 1.58.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **994** | **55** | **1,325** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 18 | 491 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 10 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 18 | 491 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 8 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 17 | 0 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 8 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 11 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 15 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 55 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 281 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 281 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 281 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 281 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 22 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.1 (rules cover 8.x), `vitest` 4.0.18 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chromatic-com/storybook`, `@google/generative-ai`, `@playwright/test`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/nextjs-vite`, `@stylistic/eslint-plugin`, `@tailwindcss/postcss`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `eslint-plugin-check-file`, `eslint-plugin-storybook`, `eslint-plugin-unicorn`, `groq-sdk`, `husky`, `jsdom`, `motion`, `prettier`, `sass`, `server-only`, `storybook`, `swr`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Yevhenbk/pharmchat.git
cd pharmchat
git checkout 54889796da5b75d2a45b8000152e41d66a5563fb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
