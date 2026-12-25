# sdip0971/Chain-Pilot

The scan reported no problems. 197 of the 1,498 checks stayed open.

| | |
|---|---|
| Project | [sdip0971/Chain-Pilot](https://github.com/sdip0971/Chain-Pilot) |
| Commit | [`a8300ab`](https://github.com/sdip0971/Chain-Pilot/tree/a8300abd69f3a177a55d1897f0faf34634146020) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 169 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,498 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 224 | The code follows the rule |
| Open | 197 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,077 | The rule does not concern this place or the installed version |
| **Total** | **1,498** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sdip0971__Chain-Pilot.csv](sdip0971__Chain-Pilot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 104 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 74 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 9 | Another function builds it. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **197** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/next.config.ts#L1))

<details>
<summary>All 197 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-015` | [src/features/credentials/components/credentials.tsx:149](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/credentials/components/credentials.tsx#L149) | Unresolved argument of date-fns#formatDistanceToNow |
| 2 | `DATEFNS-015` | [src/features/credentials/components/credentials.tsx:151](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/credentials/components/credentials.tsx#L151) | Unresolved argument of date-fns#formatDistanceToNow |
| 3 | `DATEFNS-015` | [src/features/executions/components/execution-history/executions.tsx:169](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/executions/components/execution-history/executions.tsx#L169) | Unresolved argument of date-fns#formatDistanceToNow |
| 4 | `DATEFNS-015` | [src/features/workflows/components/workflows.tsx:159](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/workflows/components/workflows.tsx#L159) | Unresolved argument of date-fns#formatDistanceToNow |
| 5 | `DATEFNS-015` | [src/features/workflows/components/workflows.tsx:160](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/workflows/components/workflows.tsx#L160) | Unresolved argument of date-fns#formatDistanceToNow |
| 6 | `NEXT-ACTION-001` | [src/features/executions/lib/action.ts:11](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/executions/lib/action.ts#L11) | - |
| 7 | `NEXT-ACTION-001` | [src/features/workflows/servers/workflow-action.ts:4](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/workflows/servers/workflow-action.ts#L4) | - |
| 8 | `NEXT-APP-001` | [src/app/(auth)/login/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/login/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/(auth)/signup/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/signup/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/(dashboard)/(editor)/workflows/\[workflowID\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28editor%29/workflows/%5BworkflowID%5D/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/(dashboard)/(others)/credentials/\[credentialId\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/%5BcredentialId%5D/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/(dashboard)/(others)/credentials/new/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/new/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/(dashboard)/(others)/credentials/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/page.tsx#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/(dashboard)/(others)/executions/\[executionId\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/%5BexecutionId%5D/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [src/app/(dashboard)/(others)/executions/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/page.tsx#L1) | - |
| 16 | `NEXT-APP-001` | [src/app/(dashboard)/(others)/workflows/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/workflows/page.tsx#L1) | - |
| 17 | `NEXT-APP-001` | [src/app/api/auth/\[...all\]/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 18 | `NEXT-APP-001` | [src/app/api/inngest/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/inngest/route.ts#L1) | - |
| 19 | `NEXT-APP-001` | [src/app/api/sentry-example-api/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/sentry-example-api/route.ts#L1) | - |
| 20 | `NEXT-APP-001` | [src/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/trpc/%5Btrpc%5D/route.ts#L1) | - |
| 21 | `NEXT-APP-001` | [src/app/api/webhooks/Stripe/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/webhooks/Stripe/route.ts#L1) | - |
| 22 | `NEXT-APP-001` | [src/app/api/webhooks/google-form/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/webhooks/google-form/route.ts#L1) | - |
| 23 | `NEXT-APP-001` | [src/app/sentry-example-page/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/sentry-example-page/page.tsx#L1) | - |
| 24 | `NEXT-CLIENT-001` | [src/app/(dashboard)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/layout.tsx#L1) | - |
| 25 | `NEXT-CLIENT-001` | [src/app/(dashboard)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/layout.tsx#L1) | - |
| 26 | `NEXT-CLIENT-001` | [src/app/sentry-example-page/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/sentry-example-page/page.tsx#L1) | - |
| 27 | `NEXT-CLIENT-001` | [src/app/sentry-example-page/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/sentry-example-page/page.tsx#L1) | - |
| 28 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 29 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/next.config.ts#L1) | Unresolved configuration field distDir |
| 30 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/next.config.ts#L1) | Unresolved configuration field basePath |
| 31 | `NEXT-FETCH-001` | [src/app/(auth)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/layout.tsx#L1) | - |
| 32 | `NEXT-FETCH-001` | [src/app/(auth)/login/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/login/page.tsx#L1) | - |
| 33 | `NEXT-FETCH-001` | [src/app/(auth)/signup/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/signup/page.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [src/app/(dashboard)/(editor)/workflows/\[workflowID\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28editor%29/workflows/%5BworkflowID%5D/page.tsx#L1) | - |
| 35 | `NEXT-FETCH-001` | [src/app/(dashboard)/(others)/credentials/\[credentialId\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/%5BcredentialId%5D/page.tsx#L1) | - |
| 36 | `NEXT-FETCH-001` | [src/app/(dashboard)/(others)/credentials/new/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/new/page.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [src/app/(dashboard)/(others)/credentials/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/page.tsx#L1) | - |
| 38 | `NEXT-FETCH-001` | [src/app/(dashboard)/(others)/executions/\[executionId\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/%5BexecutionId%5D/page.tsx#L1) | - |
| 39 | `NEXT-FETCH-001` | [src/app/(dashboard)/(others)/executions/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/page.tsx#L1) | - |
| 40 | `NEXT-FETCH-001` | [src/app/(dashboard)/(others)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/layout.tsx#L1) | - |
| 41 | `NEXT-FETCH-001` | [src/app/(dashboard)/(others)/workflows/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/workflows/page.tsx#L1) | - |
| 42 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/layout.tsx#L1) | - |
| 43 | `NEXT-FILE-002` | [src/app/global-error.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/global-error.tsx#L1) | - |
| 44 | `NEXT-GROUP-001` | [src/app/(auth)/login/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/login/page.tsx#L1) | - |
| 45 | `NEXT-GROUP-001` | [src/app/(auth)/signup/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/signup/page.tsx#L1) | - |
| 46 | `NEXT-GROUP-001` | [src/app/(dashboard)/(others)/credentials/new/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/new/page.tsx#L1) | - |
| 47 | `NEXT-GROUP-001` | [src/app/(dashboard)/(others)/credentials/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/page.tsx#L1) | - |
| 48 | `NEXT-GROUP-001` | [src/app/(dashboard)/(others)/executions/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/page.tsx#L1) | - |
| 49 | `NEXT-GROUP-001` | [src/app/(dashboard)/(others)/workflows/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/workflows/page.tsx#L1) | - |
| 50 | `NEXT-GROUP-001` | [src/app/sentry-example-page/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/sentry-example-page/page.tsx#L1) | - |
| 51 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 53 | `NEXT-HANDLER-001` | [src/app/api/inngest/route.ts:6](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/inngest/route.ts#L6) | Unresolved entry GET |
| 54 | `NEXT-HANDLER-001` | [src/app/api/inngest/route.ts:6](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/inngest/route.ts#L6) | Unresolved entry POST |
| 55 | `NEXT-HANDLER-001` | [src/app/api/inngest/route.ts:6](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/inngest/route.ts#L6) | Unresolved entry PUT |
| 56 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:5](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/trpc/%5Btrpc%5D/route.ts#L5) | Unresolved result for GET |
| 57 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:5](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/trpc/%5Btrpc%5D/route.ts#L5) | Unresolved result for POST |
| 58 | `NEXT-HANDLER-001` | [src/app/api/webhooks/Stripe/route.ts:6](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/webhooks/Stripe/route.ts#L6) | Unresolved result flow for POST |
| 59 | `NEXT-HANDLER-001` | [src/app/api/webhooks/google-form/route.ts:5](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/webhooks/google-form/route.ts#L5) | Unresolved result flow for POST |
| 60 | `NEXT-IMAGE-001` | [src/components/ui/mycomponents/base-execution-node.tsx:57](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/components/ui/mycomponents/base-execution-node.tsx#L57) | Cannot verify next/image#default width, height |
| 61 | `NEXT-INSTRUMENT-001` | [src/instrumentation.ts:3](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/instrumentation.ts#L3) | Unresolved configuration field output |
| 62 | `NEXT-LAYOUT-001` | [src/app/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/layout.tsx#L1) | - |
| 63 | `NEXT-LINK-001` | [src/components/ui/mycomponents/app-sidebar.tsx:89](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/components/ui/mycomponents/app-sidebar.tsx#L89) | Cannot verify next/link#default href, as |
| 64 | `NEXT-LINK-001` | [src/components/ui/mycomponents/entity-components.tsx:92](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/components/ui/mycomponents/entity-components.tsx#L92) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [src/components/ui/mycomponents/entity-components.tsx:314](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/components/ui/mycomponents/entity-components.tsx#L314) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/next.config.ts#L1) | Unresolved configuration combination |
| 67 | `NEXT-META-001` | [src/app/(auth)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/layout.tsx#L1) | - |
| 68 | `NEXT-META-001` | [src/app/(auth)/login/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/login/page.tsx#L1) | - |
| 69 | `NEXT-META-001` | [src/app/(auth)/signup/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/signup/page.tsx#L1) | - |
| 70 | `NEXT-META-001` | [src/app/(dashboard)/(editor)/workflows/\[workflowID\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28editor%29/workflows/%5BworkflowID%5D/page.tsx#L1) | - |
| 71 | `NEXT-META-001` | [src/app/(dashboard)/(others)/credentials/\[credentialId\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/%5BcredentialId%5D/page.tsx#L1) | - |
| 72 | `NEXT-META-001` | [src/app/(dashboard)/(others)/credentials/new/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/new/page.tsx#L1) | - |
| 73 | `NEXT-META-001` | [src/app/(dashboard)/(others)/credentials/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/page.tsx#L1) | - |
| 74 | `NEXT-META-001` | [src/app/(dashboard)/(others)/executions/\[executionId\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/%5BexecutionId%5D/page.tsx#L1) | - |
| 75 | `NEXT-META-001` | [src/app/(dashboard)/(others)/executions/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/page.tsx#L1) | - |
| 76 | `NEXT-META-001` | [src/app/(dashboard)/(others)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/layout.tsx#L1) | - |
| 77 | `NEXT-META-001` | [src/app/(dashboard)/(others)/workflows/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/workflows/page.tsx#L1) | - |
| 78 | `NEXT-META-001` | [src/app/(dashboard)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/layout.tsx#L1) | - |
| 79 | `NEXT-META-001` | [src/app/layout.tsx:18](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/layout.tsx#L18) | - |
| 80 | `NEXT-META-001` | [src/app/sentry-example-page/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/sentry-example-page/page.tsx#L1) | - |
| 81 | `NEXT-RSC-001` | [sentry.edge.config.ts:6](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/sentry.edge.config.ts#L6) | - |
| 82 | `NEXT-RSC-001` | [sentry.server.config.ts:5](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/sentry.server.config.ts#L5) | - |
| 83 | `NEXT-RSC-001` | [src/app/(auth)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/layout.tsx#L1) | - |
| 84 | `NEXT-RSC-001` | [src/app/(auth)/login/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/login/page.tsx#L1) | - |
| 85 | `NEXT-RSC-001` | [src/app/(auth)/signup/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28auth%29/signup/page.tsx#L1) | - |
| 86 | `NEXT-RSC-001` | [src/app/(dashboard)/(editor)/workflows/\[workflowID\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28editor%29/workflows/%5BworkflowID%5D/page.tsx#L1) | - |
| 87 | `NEXT-RSC-001` | [src/app/(dashboard)/(others)/credentials/\[credentialId\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/%5BcredentialId%5D/page.tsx#L1) | - |
| 88 | `NEXT-RSC-001` | [src/app/(dashboard)/(others)/credentials/new/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/new/page.tsx#L1) | - |
| 89 | `NEXT-RSC-001` | [src/app/(dashboard)/(others)/credentials/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/credentials/page.tsx#L1) | - |
| 90 | `NEXT-RSC-001` | [src/app/(dashboard)/(others)/executions/\[executionId\]/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/%5BexecutionId%5D/page.tsx#L1) | - |
| 91 | `NEXT-RSC-001` | [src/app/(dashboard)/(others)/executions/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/executions/page.tsx#L1) | - |
| 92 | `NEXT-RSC-001` | [src/app/(dashboard)/(others)/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/layout.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [src/app/(dashboard)/(others)/workflows/page.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/%28dashboard%29/%28others%29/workflows/page.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [src/app/api/auth/\[...all\]/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 95 | `NEXT-RSC-001` | [src/app/api/inngest/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/inngest/route.ts#L1) | - |
| 96 | `NEXT-RSC-001` | [src/app/api/sentry-example-api/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/sentry-example-api/route.ts#L1) | - |
| 97 | `NEXT-RSC-001` | [src/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/trpc/%5Btrpc%5D/route.ts#L1) | - |
| 98 | `NEXT-RSC-001` | [src/app/api/webhooks/Stripe/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/webhooks/Stripe/route.ts#L1) | - |
| 99 | `NEXT-RSC-001` | [src/app/api/webhooks/google-form/route.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/api/webhooks/google-form/route.ts#L1) | - |
| 100 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/app/layout.tsx#L1) | - |
| 101 | `NEXT-RSC-001` | [src/components/ui/mycomponents/app-header.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/components/ui/mycomponents/app-header.tsx#L1) | - |
| 102 | `NEXT-RSC-001` | [src/config/constants.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/config/constants.ts#L1) | - |
| 103 | `NEXT-RSC-001` | [src/features/credentials/server/params-loader.ts:2](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/credentials/server/params-loader.ts#L2) | - |
| 104 | `NEXT-RSC-001` | [src/features/credentials/server/prefetch.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/credentials/server/prefetch.ts#L1) | - |
| 105 | `NEXT-RSC-001` | [src/features/credentials/server/router.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/credentials/server/router.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [src/features/executions/lib/execution-registry.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/executions/lib/execution-registry.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [src/features/executions/lib/executors.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/executions/lib/executors.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [src/features/executions/server/params-loader.ts:2](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/executions/server/params-loader.ts#L2) | - |
| 109 | `NEXT-RSC-001` | [src/features/executions/server/prefetch.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/executions/server/prefetch.ts#L1) | - |
| 110 | `NEXT-RSC-001` | [src/features/executions/server/router.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/executions/server/router.ts#L1) | - |
| 111 | `NEXT-RSC-001` | [src/features/workflows/params.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/workflows/params.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [src/features/workflows/servers/params-loader.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/workflows/servers/params-loader.ts#L1) | - |
| 113 | `NEXT-RSC-001` | [src/features/workflows/servers/prefetch.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/workflows/servers/prefetch.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [src/features/workflows/servers/router.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/features/workflows/servers/router.ts#L1) | - |
| 115 | `NEXT-RSC-001` | [src/inngest/channels/workflowChannel.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/inngest/channels/workflowChannel.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [src/inngest/client.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/inngest/client.ts#L1) | - |
| 117 | `NEXT-RSC-001` | [src/inngest/function.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/inngest/function.ts#L1) | - |
| 118 | `NEXT-RSC-001` | [src/inngest/utils.ts:2](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/inngest/utils.ts#L2) | - |
| 119 | `NEXT-RSC-001` | [src/instrumentation.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/instrumentation.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [src/lib/auth-utils.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/lib/auth-utils.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [src/lib/auth.ts:2](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/lib/auth.ts#L2) | - |
| 122 | `NEXT-RSC-001` | [src/lib/db.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/lib/db.ts#L1) | - |
| 123 | `NEXT-RSC-001` | [src/lib/encryption.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/lib/encryption.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [src/trpc/init.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/init.ts#L1) | - |
| 125 | `NEXT-RSC-001` | [src/trpc/query-client.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/query-client.ts#L1) | - |
| 126 | `NEXT-RSC-001` | [src/trpc/routers/\_app.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/routers/_app.ts#L1) | - |
| 127 | `NEXT-RSC-001` | [src/trpc/server.tsx:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/server.tsx#L1) | - |
| 128 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/next.config.ts#L1) | Unresolved configuration field target |
| 129 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 130 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 131 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 132 | `TQ-QUERY-001` | [src/hooks/use-credentials.ts:27](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L27) | Unresolved argument of @tanstack/react-query#useMutation |
| 133 | `TQ-QUERY-001` | [src/hooks/use-credentials.ts:45](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L45) | Unresolved argument of @tanstack/react-query#useMutation |
| 134 | `TQ-QUERY-001` | [src/hooks/use-credentials.ts:73](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L73) | Unresolved argument of @tanstack/react-query#useMutation |
| 135 | `TQ-QUERY-001` | [src/hooks/use-workflows.ts:23](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L23) | Unresolved argument of @tanstack/react-query#useMutation |
| 136 | `TQ-QUERY-001` | [src/hooks/use-workflows.ts:38](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L38) | Unresolved argument of @tanstack/react-query#useMutation |
| 137 | `TQ-QUERY-001` | [src/hooks/use-workflows.ts:63](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L63) | Unresolved argument of @tanstack/react-query#useMutation |
| 138 | `TQ-QUERY-001` | [src/hooks/use-workflows.ts:82](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L82) | Unresolved argument of @tanstack/react-query#useMutation |
| 139 | `TQ-QUERY-001` | [src/hooks/use-workflows.ts:102](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L102) | Unresolved argument of @tanstack/react-query#useMutation |
| 140 | `TQ-QUERY-001` | [src/hooks/use-workflows.ts:118](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L118) | Unresolved argument of @tanstack/react-query#useMutation |
| 141 | `TQ-QUERY-002` | [src/trpc/client.tsx:54](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/client.tsx#L54) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 142 | `TQ-QUERY-003` | [src/hooks/use-credentials.ts:20](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L20) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 143 | `TQ-QUERY-003` | [src/hooks/use-credentials.ts:65](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L65) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 144 | `TQ-QUERY-003` | [src/hooks/use-execution.ts:21](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L21) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 145 | `TQ-QUERY-003` | [src/hooks/use-execution.ts:29](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L29) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 146 | `TQ-QUERY-003` | [src/hooks/use-workflows.ts:17](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L17) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 147 | `TQ-QUERY-003` | [src/hooks/use-workflows.ts:56](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L56) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 148 | `TQ-QUERY-006` | [src/hooks/use-credentials.ts:20](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 149 | `TQ-QUERY-006` | [src/hooks/use-credentials.ts:65](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L65) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 150 | `TQ-QUERY-006` | [src/hooks/use-credentials.ts:97](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L97) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 151 | `TQ-QUERY-006` | [src/hooks/use-execution.ts:21](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 152 | `TQ-QUERY-006` | [src/hooks/use-execution.ts:29](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L29) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 153 | `TQ-QUERY-006` | [src/hooks/use-workflows.ts:17](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 154 | `TQ-QUERY-006` | [src/hooks/use-workflows.ts:56](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L56) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 155 | `TQ-QUERY-012` | [src/hooks/use-credentials.ts:97](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L97) | Cannot verify @tanstack/react-query#useQuery enabled |
| 156 | `TQ-QUERY-014` | [src/hooks/use-credentials.ts:20](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 157 | `TQ-QUERY-014` | [src/hooks/use-credentials.ts:65](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L65) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 158 | `TQ-QUERY-014` | [src/hooks/use-credentials.ts:97](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L97) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 159 | `TQ-QUERY-014` | [src/hooks/use-execution.ts:21](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 160 | `TQ-QUERY-014` | [src/hooks/use-execution.ts:29](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L29) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 161 | `TQ-QUERY-014` | [src/hooks/use-workflows.ts:17](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 162 | `TQ-QUERY-014` | [src/hooks/use-workflows.ts:56](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L56) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 163 | `TQ-QUERY-015` | [src/hooks/use-credentials.ts:20](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 164 | `TQ-QUERY-015` | [src/hooks/use-credentials.ts:27](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L27) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 165 | `TQ-QUERY-015` | [src/hooks/use-credentials.ts:45](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L45) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 166 | `TQ-QUERY-015` | [src/hooks/use-credentials.ts:65](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L65) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 167 | `TQ-QUERY-015` | [src/hooks/use-credentials.ts:73](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L73) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 168 | `TQ-QUERY-015` | [src/hooks/use-credentials.ts:97](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L97) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 169 | `TQ-QUERY-015` | [src/hooks/use-execution.ts:21](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 170 | `TQ-QUERY-015` | [src/hooks/use-execution.ts:29](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L29) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 171 | `TQ-QUERY-015` | [src/hooks/use-workflows.ts:17](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 172 | `TQ-QUERY-015` | [src/hooks/use-workflows.ts:23](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L23) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 173 | `TQ-QUERY-015` | [src/hooks/use-workflows.ts:38](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L38) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 174 | `TQ-QUERY-015` | [src/hooks/use-workflows.ts:56](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L56) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 175 | `TQ-QUERY-015` | [src/hooks/use-workflows.ts:63](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L63) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 176 | `TQ-QUERY-015` | [src/hooks/use-workflows.ts:82](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L82) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 177 | `TQ-QUERY-015` | [src/hooks/use-workflows.ts:102](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L102) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 178 | `TQ-QUERY-015` | [src/hooks/use-workflows.ts:118](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L118) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 179 | `TQ-QUERY-016` | [src/hooks/use-credentials.ts:20](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 180 | `TQ-QUERY-016` | [src/hooks/use-credentials.ts:65](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L65) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 181 | `TQ-QUERY-016` | [src/hooks/use-credentials.ts:97](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L97) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 182 | `TQ-QUERY-016` | [src/hooks/use-execution.ts:21](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 183 | `TQ-QUERY-016` | [src/hooks/use-execution.ts:29](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L29) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 184 | `TQ-QUERY-016` | [src/hooks/use-workflows.ts:17](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 185 | `TQ-QUERY-016` | [src/hooks/use-workflows.ts:56](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L56) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 186 | `TQ-QUERY-017` | [src/hooks/use-credentials.ts:20](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 187 | `TQ-QUERY-017` | [src/hooks/use-credentials.ts:65](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L65) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 188 | `TQ-QUERY-017` | [src/hooks/use-credentials.ts:97](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L97) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 189 | `TQ-QUERY-017` | [src/hooks/use-execution.ts:21](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 190 | `TQ-QUERY-017` | [src/hooks/use-execution.ts:29](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-execution.ts#L29) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 191 | `TQ-QUERY-017` | [src/hooks/use-workflows.ts:17](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 192 | `TQ-QUERY-017` | [src/hooks/use-workflows.ts:56](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-workflows.ts#L56) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 193 | `TQ-QUERY-019` | [src/hooks/use-credentials.ts:97](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/hooks/use-credentials.ts#L97) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 194 | `TRPC-008` | [src/trpc/init.ts:18](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/init.ts#L18) | Cannot verify @trpc/server#initTRPC.create transformer |
| 195 | `TRPC-010` | [src/trpc/init.ts:33](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/init.ts#L33) | A condition decides whether @trpc/server#TRPCError runs |
| 196 | `TRPC-011` | [src/trpc/init.ts:33](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/init.ts#L33) | A condition decides whether @trpc/server#TRPCError runs |
| 197 | `TRPC-012` | [src/trpc/init.ts:33](https://github.com/sdip0971/Chain-Pilot/blob/a8300abd69f3a177a55d1897f0faf34634146020/src/trpc/init.ts#L33) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.9 | 0 | 10 | 124 | 1,061 |
| `zod` | 4.2.1 | 0 | 90 | 0 | 0 |
| `react` | 19.1.0 | 0 | 82 | 0 | 0 |
| `@tanstack/react-query` | 5.90.12 | 0 | 3 | 62 | 0 |
| `react-hook-form` | 7.69.0 | 0 | 35 | 2 | 0 |
| `@prisma/client` | 6.19.1 | 0 | 0 | 0 | 9 |
| `@trpc/server` | 11.8.1 | 0 | 2 | 4 | 0 |
| `ai` | 6.0.3 | 0 | 0 | 0 | 6 |
| `date-fns` | 4.1.0 | 0 | 0 | 5 | 0 |
| `better-auth` | 1.4.9 | 0 | 2 | 0 | 1 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **224** | **197** | **1,077** |

<details>
<summary>Results by rule (78 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 3 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 3 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 5 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 2 | 486 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 16 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 488 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 4 | 24 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 12 | 2 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 7 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 9 | 1 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 4 | 1 | 2 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 14 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 47 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 20 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 13 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 19 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 37 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 7 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 7 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 7 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 7 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 7 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 16 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TRPC-004`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55) | 0 | 1 | 0 | 0 |
| [`TRPC-006`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-008`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 0 | 1 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 1 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 24 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 57 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.1 (rules cover 7.x), `ai` 6.0.3 (rules cover 7.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 79 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/openai`, `@better-auth/cli`, `@biomejs/biome`, `@google/genai`, `@hookform/resolvers`, `@inngest/realtime`, `@paralleldrive/cuid2`, `@polar-sh/better-auth`, `@polar-sh/sdk`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@sentry/nextjs`, `@tailwindcss/postcss`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/node`, `@types/react`, `@types/react-dom`, `@xyflow/react`, `class-variance-authority`, `client-only`, `clsx`, `cmdk`, `crypto`, `cryptr`, `dotenv`, `dotenv-cli`, `embla-carousel-react`, `handlebars`, `inngest`, `inngest-cli`, `input-otp`, `jotai`, `ky`, `lucide-react`, `mprocs`, `next-themes`, `nuqs`, `prisma`, `random-word-slugs`, `react-day-picker`, `react-error-boundary`, `react-resizable-panels`, `recharts`, `server-only`, `sonner`, `superjson`, `tailwind-merge`, `toposort`, `tsx`, `tw-animate-css`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sdip0971/Chain-Pilot.git
cd Chain-Pilot
git checkout a8300abd69f3a177a55d1897f0faf34634146020
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
