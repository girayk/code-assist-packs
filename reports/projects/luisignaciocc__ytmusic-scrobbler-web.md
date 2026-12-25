# luisignaciocc/ytmusic-scrobbler-web

The scan reported no problems. 21 of the 913 checks stayed open.

| | |
|---|---|
| Project | [luisignaciocc/ytmusic-scrobbler-web](https://github.com/luisignaciocc/ytmusic-scrobbler-web) |
| Commit | [`527a129`](https://github.com/luisignaciocc/ytmusic-scrobbler-web/tree/527a129576209adef84d0a4ff1c78d2687136ed6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 147 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 913 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 15 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 877 | The rule does not concern this place or the installed version |
| **Total** | **913** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [luisignaciocc__ytmusic-scrobbler-web.csv](luisignaciocc__ytmusic-scrobbler-web.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-001` | [apps/web/lib/analyst/agent.ts:72](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/analyst/agent.ts#L72) | Cannot verify @anthropic-ai/sdk#default apiKey, authToken, credentials, config, profile |
| 2 | `ANTHROPIC-001` | [apps/web/lib/support/agent.ts:182](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/support/agent.ts#L182) | Cannot verify @anthropic-ai/sdk#default apiKey, authToken, credentials, config, profile |
| 3 | `ANTHROPIC-002` | [apps/web/lib/analyst/agent.ts:72](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/analyst/agent.ts#L72) | Cannot verify @anthropic-ai/sdk#default maxRetries |
| 4 | `ANTHROPIC-002` | [apps/web/lib/support/agent.ts:182](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/support/agent.ts#L182) | Cannot verify @anthropic-ai/sdk#default maxRetries |
| 5 | `ANTHROPIC-003` | [apps/web/lib/analyst/agent.ts:86](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/analyst/agent.ts#L86) | Cannot verify @anthropic-ai/sdk#default model |
| 6 | `ANTHROPIC-003` | [apps/web/lib/support/agent.ts:196](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/support/agent.ts#L196) | Cannot verify @anthropic-ai/sdk#default model |
| 7 | `ANTHROPIC-004` | [apps/web/lib/analyst/agent.ts:86](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/analyst/agent.ts#L86) | Cannot verify @anthropic-ai/sdk#default max_tokens |
| 8 | `ANTHROPIC-004` | [apps/web/lib/support/agent.ts:196](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/support/agent.ts#L196) | Cannot verify @anthropic-ai/sdk#default max_tokens |
| 9 | `ANTHROPIC-005` | [apps/web/lib/analyst/agent.ts:86](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/analyst/agent.ts#L86) | Cannot verify @anthropic-ai/sdk#default messages |
| 10 | `ANTHROPIC-005` | [apps/web/lib/support/agent.ts:196](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/support/agent.ts#L196) | Cannot verify @anthropic-ai/sdk#default messages |
| 11 | `NEXTAUTH-002` | [apps/web/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Cannot verify next-auth#default providers |
| 12 | `RESEND-004` | [apps/web/app/api/webhooks/inbound-email/route.ts:75](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/app/api/webhooks/inbound-email/route.ts#L75) | Unresolved argument of resend#Resend |
| 13 | `STRIPE-002` | [apps/web-admin/src/app/api/stats/stripe/route.ts:26](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web-admin/src/app/api/stats/stripe/route.ts#L26) | Unresolved argument of stripe#default |
| 14 | `STRIPE-002` | [apps/web/lib/billing/provider.ts:34](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/billing/provider.ts#L34) | Unresolved argument of stripe#default |
| 15 | `STRIPE-003` | [apps/web/lib/billing/provider.ts:34](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/billing/provider.ts#L34) | Unresolved argument of stripe#default |
| 16 | `STRIPE-008` | [apps/web/lib/billing/provider.ts:34](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/billing/provider.ts#L34) | Unresolved argument of stripe#default |
| 17 | `STRIPE-009` | [apps/web/lib/billing/provider.ts:34](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/billing/provider.ts#L34) | Cannot verify stripe#default authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEven |
| 18 | `STRIPE-010` | [apps/web/lib/billing/provider.ts:34](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web/lib/billing/provider.ts#L34) | Cannot verify stripe#default appInfo |
| 19 | `STRIPE-014` | [apps/web-admin/src/app/api/stats/stripe/route.ts:32](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web-admin/src/app/api/stats/stripe/route.ts#L32) | Cannot verify stripe#default limit |
| 20 | `STRIPE-014` | [apps/web-admin/src/app/api/stats/stripe/route.ts:33](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web-admin/src/app/api/stats/stripe/route.ts#L33) | Cannot verify stripe#default limit |
| 21 | `STRIPE-014` | [apps/web-admin/src/app/api/stats/stripe/route.ts:34](https://github.com/luisignaciocc/ytmusic-scrobbler-web/blob/527a129576209adef84d0a4ff1c78d2687136ed6/apps/web-admin/src/app/api/stats/stripe/route.ts#L34) | Cannot verify stripe#default limit |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.2.35 | 0 | 0 | 0 | 570 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 204 |
| `@nestjs/core` | 10.4.22 | 0 | 0 | 0 | 55 |
| `react` | 18.3.1 | 0 | 0 | 0 | 35 |
| `stripe` | 23.1.0 | 0 | 3 | 9 | 2 |
| `next-auth` | 4.24.15 | 0 | 12 | 1 | 0 |
| `@anthropic-ai/sdk` | 1.8.0 | 0 | 0 | 10 | 2 |
| `resend` | 4.8.0, 6.38.0 | 0 | 0 | 1 | 5 |
| `@nestjs/config` | 3.3.0 | 0 | 0 | 0 | 3 |
| `@nestjs/cli` | 10.4.9 | 0 | 0 | 0 | 1 |
| `@nestjs/schedule` | 4.1.2 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 10.4.22 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **15** | **21** | **877** |

<details>
<summary>Results by rule (71 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 2 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 2 | 0 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 2 | 0 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 2 | 0 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 2 | 0 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 2 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 6 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 149 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 0 | 25 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 149 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 0 | 8 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 0 | 6 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 0 | 23 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 3 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 23 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 0 | 2 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 15 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 0 | 8 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 2 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 0 | 66 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 23 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 27 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 1 | 1 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 11 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 29 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 29 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 29 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 29 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 29 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 29 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 29 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 14 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 18 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 3 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 2 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 1 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 1 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 1 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 1 | 1 |
| [`STRIPE-014`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/autoPagination.ts#L490-L500) | 0 | 1 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 10.4.9 (rules cover 12.x), `@nestjs/config` 3.3.0 (rules cover 12.x), `@nestjs/core` 10.4.22 (rules cover 12.x), `@nestjs/schedule` 4.1.2 (rules cover 12.x), `@nestjs/testing` 10.4.22 (rules cover 12.x), `@prisma/client` 5.22.0 (rules cover 7.x), `next` 14.2.35 (rules cover 16.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `resend` 4.8.0 (rules cover 6.x), `supertest` 6.3.4 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bull-board/api`, `@bull-board/express`, `@bull-board/nestjs`, `@nestjs/bull`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@paddle/paddle-node-sdk`, `@radix-ui/react-icons`, `@sentry/nestjs`, `@sentry/nextjs`, `@sentry/profiling-node`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/xml2js`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/analytics`, `bull`, `class-variance-authority`, `clsx`, `crypto`, `dotenv-cli`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-config-turbo`, `eslint-plugin-deprecation`, `eslint-plugin-import`, `eslint-plugin-simple-import-sort`, `eslint-plugin-storybook`, `eslint-plugin-unused-imports`, `express-basic-auth`, `lucide-react`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `python-shell`, `react-loading-skeleton`, `reflect-metadata`, `source-map-support`, `tailwind-merge`, `tailwindcss-animate`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsx`, `turbo`, `typescript`, `use-debounce`, `xml2js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/luisignaciocc/ytmusic-scrobbler-web.git
cd ytmusic-scrobbler-web
git checkout 527a129576209adef84d0a4ff1c78d2687136ed6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
