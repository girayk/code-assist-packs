# CrashBytes/ByteSizedExamples

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [CrashBytes/ByteSizedExamples](https://github.com/CrashBytes/ByteSizedExamples) |
| Commit | [`605ab5c`](https://github.com/CrashBytes/ByteSizedExamples/tree/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 360 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 424 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 338 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 56 | The rule does not concern this place or the installed version |
| **Total** | **424** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CrashBytes__ByteSizedExamples.csv](CrashBytes__ByteSizedExamples.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `ZOD-001`, 1 place

| | |
|---|---|
| Rule | `ZOD-001` ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988)) |
| Severity | Warning |
| Library | `zod` 4.6.7 |
| Review | Not reviewed |

**Problem.** The typed record factory takes a key schema and a value schema.

**Fix.** Pass both schemas, using a string key schema to preserve the shorthand behavior.

<details>
<summary>The place</summary>

- [whitelabel-app/validation/configSchema.js:163](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/validation/configSchema.js#L163)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 11 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **29** | |

The scan also recorded these project-wide gaps:

- No verified release binding for @anthropic-ai/sdk (missing lock evidence for @anthropic-ai/sdk)
- No verified release binding for react (missing lock evidence for react)
- No verified release binding for react-dom (missing lock evidence for react-dom)
- No verified release binding for zod (missing lock evidence for zod)
- Cannot resolve configuration ([whitelabel-app/dashboard/next.config.js:2](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/next.config.js#L2))

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-007` | [react-native-rag-tutorial/server/src/app.ts:32](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/react-native-rag-tutorial/server/src/app.ts#L32) | Unresolved argument of express#default |
| 2 | `NEXT-APP-001` | [whitelabel-app/dashboard/app/api/save-config/route.ts:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/api/save-config/route.ts#L1) | - |
| 3 | `NEXT-APP-001` | [whitelabel-app/dashboard/app/page.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/page.tsx#L1) | - |
| 4 | `NEXT-CLIENT-001` | [whitelabel-app/dashboard/app/page.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/page.tsx#L1) | - |
| 5 | `NEXT-CLIENT-001` | [whitelabel-app/dashboard/app/page.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/page.tsx#L1) | - |
| 6 | `NEXT-CONFIG-001` | [whitelabel-app/dashboard/next.config.js:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 7 | `NEXT-CONFIG-002` | [whitelabel-app/dashboard/next.config.js:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/next.config.js#L1) | Unresolved configuration field distDir |
| 8 | `NEXT-CONFIG-003` | [whitelabel-app/dashboard/next.config.js:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/next.config.js#L1) | Unresolved configuration field basePath |
| 9 | `NEXT-EXPORT-001` | [whitelabel-app/dashboard/next.config.js:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/next.config.js#L1) | Unresolved configuration combination |
| 10 | `NEXT-FETCH-001` | [whitelabel-app/dashboard/app/layout.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/layout.tsx#L1) | - |
| 11 | `NEXT-GROUP-001` | [whitelabel-app/dashboard/app/page.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/page.tsx#L1) | - |
| 12 | `NEXT-HANDLER-001` | [whitelabel-app/dashboard/app/api/save-config/route.ts:5](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/api/save-config/route.ts#L5) | Unresolved result flow for POST |
| 13 | `NEXT-ISR-001` | [whitelabel-app/dashboard/app/api/save-config/route.ts:5](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/api/save-config/route.ts#L5) | Unsupported invocation path |
| 14 | `NEXT-LAYOUT-001` | [whitelabel-app/dashboard/app/layout.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/layout.tsx#L1) | - |
| 15 | `NEXT-LOCALE-001` | [whitelabel-app/dashboard/next.config.js:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/next.config.js#L1) | Unresolved configuration combination |
| 16 | `NEXT-META-001` | [whitelabel-app/dashboard/app/layout.tsx:4](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/layout.tsx#L4) | - |
| 17 | `NEXT-META-001` | [whitelabel-app/dashboard/app/page.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/page.tsx#L1) | - |
| 18 | `NEXT-RSC-001` | [whitelabel-app/dashboard/app/api/save-config/route.ts:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/api/save-config/route.ts#L1) | - |
| 19 | `NEXT-RSC-001` | [whitelabel-app/dashboard/app/layout.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/layout.tsx#L1) | - |
| 20 | `NEXT-RUNTIME-002` | [whitelabel-app/dashboard/app/api/save-config/route.ts:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/api/save-config/route.ts#L1) | Unresolved file contract |
| 21 | `NEXT-RUNTIME-002` | [whitelabel-app/dashboard/app/layout.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/layout.tsx#L1) | Unresolved file contract |
| 22 | `NEXT-RUNTIME-002` | [whitelabel-app/dashboard/app/page.tsx:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/app/page.tsx#L1) | Unresolved file contract |
| 23 | `NEXT-TARGET-001` | [whitelabel-app/dashboard/next.config.js:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/next.config.js#L1) | Unresolved configuration field target |
| 24 | `NEXT-WORKSPACE-001` | [whitelabel-app/dashboard/next.config.js:1](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/whitelabel-app/dashboard/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 25 | `TLR-005` | [localization-tutorial/react-i18next-example/src/test/test-utils.tsx:28](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/localization-tutorial/react-i18next-example/src/test/test-utils.tsx#L28) | Cannot verify @testing-library/react#render onUncaughtError |
| 26 | `TLR-007` | [localization-tutorial/react-i18next-example/src/test/test-utils.tsx:28](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/localization-tutorial/react-i18next-example/src/test/test-utils.tsx#L28) | Cannot verify @testing-library/react#render legacyRoot |
| 27 | `TLR-014` | [localization-tutorial/react-i18next-example/src/test/test-utils.tsx:28](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/localization-tutorial/react-i18next-example/src/test/test-utils.tsx#L28) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 28 | `TLUE-011` | [localization-tutorial/react-i18next-example/src/components/SearchBar.test.tsx:281](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/localization-tutorial/react-i18next-example/src/components/SearchBar.test.tsx#L281) | Unresolved argument of @testing-library/user-event#default.setup |
| 29 | `TLUE-030` | [localization-tutorial/react-i18next-example/src/components/SearchBar.test.tsx:281](https://github.com/CrashBytes/ByteSizedExamples/blob/605ab5ce8054d3b2dd3be4e9f096dc6558e8792f/localization-tutorial/react-i18next-example/src/components/SearchBar.test.tsx#L281) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 1 | 161 | 0 | 0 |
| `@testing-library/user-event` | 14.6.7 | 0 | 74 | 2 | 0 |
| `next` | 16.4.3 | 0 | 1 | 23 | 25 |
| `vitest` | 4.1.12, 5.0.3, 5.0.4, 5.0.5 | 0 | 37 | 0 | 1 |
| `supertest` | 7.2.2 | 0 | 37 | 0 | 0 |
| `express` | 5.2.1 | 0 | 11 | 1 | 0 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 10 |
| `react-i18next` | 17.0.15 | 0 | 0 | 0 | 9 |
| `@anthropic-ai/sdk` | 0.125.0, 0.134.0 | 0 | 0 | 0 | 8 |
| `react` | 19.3.0, 19.3.1 | 0 | 8 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 1 |
| `@testing-library/react` | 16.3.3 | 0 | 0 | 3 | 1 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 1 |
| `openai` | 7.34.0 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.0, 19.3.1 | 0 | 1 | 0 | 0 |
| `hono` | 4.13.13 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **338** | **29** | **56** |

<details>
<summary>Results by rule (80 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 7 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 9 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 2 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 9 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 2 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 1 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 2 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 2 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 3 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 7 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 17 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 10 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 1 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 15 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 3 | 1 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 4 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 4 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 11 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 11 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 3 | 1 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 1 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 26 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 8 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 1 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 35 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 98 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.125.0, 0.134.0 (rules cover 1.x), `hono` 4.13.13 (rules cover 5.x), `i18next` 26.4.2 (rules cover 27.x), `react-i18next` 17.0.15 (rules cover 18.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `react`, `react-dom`, `zod`, so their rules did not run.
- **No rule pack.** 93 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@eslint/js`, `@mistralai/mistralai`, `@modelcontextprotocol/sdk`, `@nomicfoundation/hardhat-chai-matchers`, `@nomicfoundation/hardhat-ethers`, `@nomicfoundation/hardhat-network-helpers`, `@nomicfoundation/hardhat-toolbox`, `@nomicfoundation/hardhat-verify`, `@nomiclabs/hardhat-ethers`, `@nomiclabs/hardhat-waffle`, `@octokit/rest`, `@opentelemetry/api`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@openzeppelin/contracts`, `@pinata/sdk`, `@rollup/plugin-node-resolve`, `@rollup/plugin-terser`, `@storybook/addon-links`, `@storybook/react-vite`, `@testing-library/jest-dom`, `@typechain/ethers-v6`, `@typechain/hardhat`, `@types/chrome`, `@types/cors`, `@types/express`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `bun-types`, `chai`, `chart.js`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `ethereum-waffle`, `ethers`, `expo`, `expo-constants`, `expo-dev-client`, `expo-dev-launcher`, `expo-dev-menu`, `expo-font`, `expo-linking`, `expo-router`, `expo-splash-screen`, `expo-sqlite`, `expo-status-bar`, `hardhat`, `hardhat-gas-reporter`, `i18next-browser-languagedetector`, `jest`, `jsdom`, `jszip`, `mocha`, `nodemon`, `postcss`, `pusher`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-web`, `react-router-dom`, `react-scripts`, `rollup`, `sinon`, `solidity-coverage`, `storybook`, `tiktoken`, `ts-jest`, `ts-node`, `tsx`, `typechain`, `typedoc`, `typescript`, `typescript-eslint`, `ulid`, `web-vitals`, `winston`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CrashBytes/ByteSizedExamples.git
cd ByteSizedExamples
git checkout 605ab5ce8054d3b2dd3be4e9f096dc6558e8792f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
