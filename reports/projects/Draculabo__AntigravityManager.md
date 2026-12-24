# Draculabo/AntigravityManager

The scan reported no problems. 202 of the 11,077 checks stayed open.

| | |
|---|---|
| Project | [Draculabo/AntigravityManager](https://github.com/Draculabo/AntigravityManager), "Antigravity Manager - Electron App" |
| Commit | [`84d3208`](https://github.com/Draculabo/AntigravityManager/tree/84d3208665dfcf7f43674c2312bb7eed16af32e3) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 2,472 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11,077 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6,979 | The code follows the rule |
| Open | 202 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,896 | The rule does not concern this place or the installed version |
| **Total** | **11,077** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Draculabo__AntigravityManager.csv.gz](Draculabo__AntigravityManager.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 202 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **202** | |

<details>
<summary>All 202 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [src/server/gateway/modules/gemini/gemini-http-transport.ts:56](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/server/gateway/modules/gemini/gemini-http-transport.ts#L56) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 2 | `AXIOS-010` | [src/server/gateway/modules/gemini/gemini-http-transport.ts:56](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/server/gateway/modules/gemini/gemini-http-transport.ts#L56) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 3 | `AXIOS-013` | [src/server/gateway/modules/gemini/gemini-http-transport.ts:56](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/server/gateway/modules/gemini/gemini-http-transport.ts#L56) | Cannot verify axios#default.post validateStatus |
| 4 | `DATEFNS-008` | [src/modules/proxy-gateway/traffic-monitor/format-traffic-time.ts:6](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/format-traffic-time.ts#L6) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-010` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficUsageWorkspace.tsx:82](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficUsageWorkspace.tsx#L82) | Unresolved argument of date-fns#addDays |
| 6 | `DATEFNS-010` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficUsageWorkspace.tsx:99](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficUsageWorkspace.tsx#L99) | Unresolved argument of date-fns#addDays |
| 7 | `DATEFNS-010` | [src/modules/proxy-gateway/traffic-monitor/native-traffic-data.ts:314](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/native-traffic-data.ts#L314) | Unresolved argument of date-fns#addDays |
| 8 | `DATEFNS-010` | [src/modules/proxy-gateway/traffic-monitor/native-traffic-data.ts:464](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/native-traffic-data.ts#L464) | Unresolved argument of date-fns#addDays |
| 9 | `DATEFNS-010` | [src/modules/proxy-gateway/traffic-monitor/native-traffic-data.ts:470](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/native-traffic-data.ts#L470) | Unresolved argument of date-fns#addDays |
| 10 | `DATEFNS-015` | [src/modules/account/components/AccountCard.tsx:151](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/account/components/AccountCard.tsx#L151) | Unresolved argument of date-fns#formatDistanceToNow |
| 11 | `DRIZZLE-005` | [src/modules/proxy-gateway/audit/audit-client-identity.ts:25](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/audit/audit-client-identity.ts#L25) | Unresolved argument of drizzle-orm#sql.join |
| 12 | `DRIZZLE-005` | [src/modules/proxy-gateway/audit/audit-session-snapshot.ts:18](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/audit/audit-session-snapshot.ts#L18) | Unresolved argument of drizzle-orm#sql.join |
| 13 | `DRIZZLE-005` | [src/modules/proxy-gateway/audit/traffic-audit-usage-overview-queries.ts:52](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/audit/traffic-audit-usage-overview-queries.ts#L52) | Unresolved argument of drizzle-orm#sql.join |
| 14 | `DRIZZLE-007` | [src/modules/error-diagnostics/error-window.database.ts:59](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/error-diagnostics/error-window.database.ts#L59) | Unresolved argument of drizzle-orm/better-sqlite3#drizzle |
| 15 | `DRIZZLE-018` | [src/modules/workspace/services/workspace-sharing-history.ts:148](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/workspace/services/workspace-sharing-history.ts#L148) | Unresolved argument of drizzle-orm/better-sqlite3#drizzle |
| 16 | `DRIZZLE-018` | [src/tests/unit/workspace-session-activity.test.ts:136](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/workspace-session-activity.test.ts#L136) | Unresolved argument of drizzle-orm/better-sqlite3#drizzle |
| 17 | `DRIZZLE-018` | [src/tests/unit/workspace-session-activity.test.ts:543](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/workspace-session-activity.test.ts#L543) | Unresolved argument of drizzle-orm/better-sqlite3#drizzle |
| 18 | `FASTIFY-013` | [src/core/management/server.ts:128](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L128) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-013` | [src/core/management/server.ts:186](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L186) | Cannot verify fastify#default handlerTimeout |
| 20 | `FASTIFY-013` | [src/core/management/server.ts:217](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L217) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-013` | [src/core/management/server.ts:272](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L272) | Cannot verify fastify#default handlerTimeout |
| 22 | `FASTIFY-014` | [scripts/acceptance/agents/aggregate.test.mjs:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/agents/aggregate.test.mjs#L41) | Cannot verify fastify#default handlerTimeout |
| 23 | `FASTIFY-014` | [scripts/acceptance/agents/aggregate.test.mjs:53](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/agents/aggregate.test.mjs#L53) | Cannot verify fastify#default handlerTimeout |
| 24 | `FASTIFY-014` | [src/core/management/server.ts:83](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L83) | Cannot verify fastify#default handlerTimeout |
| 25 | `FASTIFY-014` | [src/core/management/server.ts:94](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L94) | Cannot verify fastify#default handlerTimeout |
| 26 | `FASTIFY-014` | [src/core/management/server.ts:106](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L106) | Cannot verify fastify#default handlerTimeout |
| 27 | `FASTIFY-014` | [src/core/management/server.ts:114](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L114) | Cannot verify fastify#default handlerTimeout |
| 28 | `FASTIFY-014` | [src/core/management/server.ts:128](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L128) | Cannot verify fastify#default handlerTimeout |
| 29 | `FASTIFY-014` | [src/core/management/server.ts:186](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L186) | Cannot verify fastify#default handlerTimeout |
| 30 | `FASTIFY-014` | [src/core/management/server.ts:217](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L217) | Cannot verify fastify#default handlerTimeout |
| 31 | `FASTIFY-014` | [src/core/management/server.ts:272](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L272) | Cannot verify fastify#default handlerTimeout |
| 32 | `FASTIFY-014` | [src/tests/unit/gateway-error-diagnostic.test.ts:30](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/gateway-error-diagnostic.test.ts#L30) | Cannot verify fastify#default handlerTimeout |
| 33 | `FASTIFY-014` | [src/tests/unit/image-multipart-request.test.ts:47](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-multipart-request.test.ts#L47) | Cannot verify fastify#default handlerTimeout |
| 34 | `FASTIFY-014` | [src/tests/unit/image-multipart-request.test.ts:113](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-multipart-request.test.ts#L113) | Cannot verify fastify#default handlerTimeout |
| 35 | `FASTIFY-014` | [src/tests/unit/image-multipart-request.test.ts:147](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-multipart-request.test.ts#L147) | Cannot verify fastify#default handlerTimeout |
| 36 | `FASTIFY-014` | [src/tests/unit/image-multipart-request.test.ts:200](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-multipart-request.test.ts#L200) | Cannot verify fastify#default handlerTimeout |
| 37 | `FASTIFY-014` | [src/tests/unit/openai-hermes-prompt-http.integration.test.ts:32](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/openai-hermes-prompt-http.integration.test.ts#L32) | Cannot verify fastify#default handlerTimeout |
| 38 | `FASTIFY-014` | [src/tests/unit/openclaw-generation-http.integration.test.ts:67](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/openclaw-generation-http.integration.test.ts#L67) | Cannot verify fastify#default handlerTimeout |
| 39 | `FASTIFY-014` | [src/tests/unit/openclaw-generation-http.integration.test.ts:140](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/openclaw-generation-http.integration.test.ts#L140) | Cannot verify fastify#default handlerTimeout |
| 40 | `FASTIFY-014` | [src/tests/unit/proxy-real-path-responses.test.ts:178](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/proxy-real-path-responses.test.ts#L178) | Cannot verify fastify#default handlerTimeout |
| 41 | `FASTIFY-015` | [src/core/management/server.ts:128](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L128) | Cannot verify fastify#default bodyLimit |
| 42 | `FASTIFY-015` | [src/core/management/server.ts:186](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L186) | Cannot verify fastify#default bodyLimit |
| 43 | `FASTIFY-015` | [src/core/management/server.ts:217](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L217) | Cannot verify fastify#default bodyLimit |
| 44 | `FASTIFY-015` | [src/core/management/server.ts:272](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L272) | Cannot verify fastify#default bodyLimit |
| 45 | `FASTIFY-016` | [scripts/acceptance/agents/aggregate.test.mjs:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/agents/aggregate.test.mjs#L41) | Cannot verify fastify#default bodyLimit |
| 46 | `FASTIFY-016` | [scripts/acceptance/agents/aggregate.test.mjs:53](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/agents/aggregate.test.mjs#L53) | Cannot verify fastify#default bodyLimit |
| 47 | `FASTIFY-016` | [src/core/management/server.ts:83](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L83) | Cannot verify fastify#default bodyLimit |
| 48 | `FASTIFY-016` | [src/core/management/server.ts:94](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L94) | Cannot verify fastify#default bodyLimit |
| 49 | `FASTIFY-016` | [src/core/management/server.ts:106](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L106) | Cannot verify fastify#default bodyLimit |
| 50 | `FASTIFY-016` | [src/core/management/server.ts:114](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L114) | Cannot verify fastify#default bodyLimit |
| 51 | `FASTIFY-016` | [src/core/management/server.ts:128](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L128) | Cannot verify fastify#default bodyLimit |
| 52 | `FASTIFY-016` | [src/core/management/server.ts:186](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L186) | Cannot verify fastify#default bodyLimit |
| 53 | `FASTIFY-016` | [src/core/management/server.ts:217](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L217) | Cannot verify fastify#default bodyLimit |
| 54 | `FASTIFY-016` | [src/core/management/server.ts:272](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L272) | Cannot verify fastify#default bodyLimit |
| 55 | `FASTIFY-016` | [src/tests/unit/gateway-error-diagnostic.test.ts:30](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/gateway-error-diagnostic.test.ts#L30) | Cannot verify fastify#default bodyLimit |
| 56 | `FASTIFY-016` | [src/tests/unit/image-multipart-request.test.ts:47](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-multipart-request.test.ts#L47) | Cannot verify fastify#default bodyLimit |
| 57 | `FASTIFY-016` | [src/tests/unit/image-multipart-request.test.ts:113](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-multipart-request.test.ts#L113) | Cannot verify fastify#default bodyLimit |
| 58 | `FASTIFY-016` | [src/tests/unit/image-multipart-request.test.ts:147](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-multipart-request.test.ts#L147) | Cannot verify fastify#default bodyLimit |
| 59 | `FASTIFY-016` | [src/tests/unit/image-multipart-request.test.ts:200](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-multipart-request.test.ts#L200) | Cannot verify fastify#default bodyLimit |
| 60 | `FASTIFY-016` | [src/tests/unit/openai-hermes-prompt-http.integration.test.ts:32](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/openai-hermes-prompt-http.integration.test.ts#L32) | Cannot verify fastify#default bodyLimit |
| 61 | `FASTIFY-016` | [src/tests/unit/openclaw-generation-http.integration.test.ts:67](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/openclaw-generation-http.integration.test.ts#L67) | Cannot verify fastify#default bodyLimit |
| 62 | `FASTIFY-016` | [src/tests/unit/openclaw-generation-http.integration.test.ts:140](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/openclaw-generation-http.integration.test.ts#L140) | Cannot verify fastify#default bodyLimit |
| 63 | `FASTIFY-016` | [src/tests/unit/proxy-real-path-responses.test.ts:178](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/proxy-real-path-responses.test.ts#L178) | Cannot verify fastify#default bodyLimit |
| 64 | `FASTIFY-021` | [scripts/acceptance/agents/aggregate.test.mjs:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/agents/aggregate.test.mjs#L41) | Cannot verify fastify#default schema.body |
| 65 | `FASTIFY-021` | [scripts/acceptance/agents/aggregate.test.mjs:53](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/agents/aggregate.test.mjs#L53) | Cannot verify fastify#default schema.body |
| 66 | `FASTIFY-021` | [src/core/management/server.ts:83](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L83) | Cannot verify fastify#default schema.body |
| 67 | `FASTIFY-021` | [src/core/management/server.ts:94](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L94) | Cannot verify fastify#default schema.body |
| 68 | `FASTIFY-021` | [src/core/management/server.ts:106](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L106) | Cannot verify fastify#default schema.body |
| 69 | `FASTIFY-021` | [src/core/management/server.ts:186](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/core/management/server.ts#L186) | Cannot verify fastify#default schema.body |
| 70 | `OPENAI-002` | [scripts/github/triage-infer.mjs:101](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/github/triage-infer.mjs#L101) | Unresolved argument of openai#default |
| 71 | `OPENAI-003` | [scripts/github/triage-infer.mjs:101](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/github/triage-infer.mjs#L101) | Cannot verify openai#default httpAgent |
| 72 | `TQ-QUERY-001` | [src/modules/app-shell/components/DesktopAppearanceProvider.tsx:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/components/DesktopAppearanceProvider.tsx#L74) | Unresolved argument of @tanstack/react-query#useQuery |
| 73 | `TQ-QUERY-001` | [src/modules/config/hooks/useAppConfig.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/config/hooks/useAppConfig.ts#L41) | Unresolved argument of @tanstack/react-query#useQuery |
| 74 | `TQ-QUERY-002` | [src/tests/unit/image-send-window-settings.test.tsx:23](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/image-send-window-settings.test.tsx#L23) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 75 | `TQ-QUERY-006` | [src/modules/app-shell/components/DesktopAppearanceProvider.tsx:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/components/DesktopAppearanceProvider.tsx#L74) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 76 | `TQ-QUERY-006` | [src/modules/cloud-account/components/AutoSwitchAccountScopeSettings.tsx:22](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/components/AutoSwitchAccountScopeSettings.tsx#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 77 | `TQ-QUERY-006` | [src/modules/cloud-account/components/CloudAccountProjectIdDialog.tsx:61](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/components/CloudAccountProjectIdDialog.tsx#L61) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 78 | `TQ-QUERY-006` | [src/modules/cloud-account/hooks/useCloudAccounts.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/hooks/useCloudAccounts.ts#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 79 | `TQ-QUERY-006` | [src/modules/cloud-account/hooks/useCloudAccounts.ts:50](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/hooks/useCloudAccounts.ts#L50) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 80 | `TQ-QUERY-006` | [src/modules/cloud-account/hooks/useCloudAccounts.ts:130](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/hooks/useCloudAccounts.ts#L130) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 81 | `TQ-QUERY-006` | [src/modules/cloud-account/hooks/useCloudAccounts.ts:150](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/hooks/useCloudAccounts.ts#L150) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 82 | `TQ-QUERY-006` | [src/modules/cloud-account/hooks/useCloudAccounts.ts:180](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/hooks/useCloudAccounts.ts#L180) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 83 | `TQ-QUERY-006` | [src/modules/config/hooks/useAppConfig.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/config/hooks/useAppConfig.ts#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 84 | `TQ-QUERY-006` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx:25](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 85 | `TQ-QUERY-006` | [src/modules/workspace/hooks/useWorkspaces.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/workspace/hooks/useWorkspaces.ts#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 86 | `TQ-QUERY-006` | [src/modules/workspace/hooks/useWorkspaces.ts:52](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/workspace/hooks/useWorkspaces.ts#L52) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 87 | `TQ-QUERY-012` | [src/modules/app-shell/components/DesktopAppearanceProvider.tsx:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/components/DesktopAppearanceProvider.tsx#L74) | Cannot verify @tanstack/react-query#useQuery enabled |
| 88 | `TQ-QUERY-012` | [src/modules/cloud-account/hooks/use-account-cycle-usage.ts:24](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/hooks/use-account-cycle-usage.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 89 | `TQ-QUERY-012` | [src/modules/config/hooks/useAppConfig.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/config/hooks/useAppConfig.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 90 | `TQ-QUERY-012` | [src/modules/identity-profile/components/IdentityProfileDialog.tsx:98](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/identity-profile/components/IdentityProfileDialog.tsx#L98) | Cannot verify @tanstack/react-query#useQuery enabled |
| 91 | `TQ-QUERY-012` | [src/modules/proxy-gateway/components/GatewayToolRow.tsx:93](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/components/GatewayToolRow.tsx#L93) | Cannot verify @tanstack/react-query#useQuery enabled |
| 92 | `TQ-QUERY-012` | [src/modules/proxy-gateway/components/ThoughtRecordBrowser.tsx:20](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/components/ThoughtRecordBrowser.tsx#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 93 | `TQ-QUERY-012` | [src/modules/proxy-gateway/traffic-monitor/TrafficDetailDialog.tsx:68](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/TrafficDetailDialog.tsx#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 94 | `TQ-QUERY-012` | [src/modules/proxy-gateway/traffic-monitor/TrafficMonitorPage.tsx:235](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/TrafficMonitorPage.tsx#L235) | Cannot verify @tanstack/react-query#useQuery enabled |
| 95 | `TQ-QUERY-012` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx:19](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 96 | `TQ-QUERY-012` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficRequestContext.tsx:45](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficRequestContext.tsx#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 97 | `TQ-QUERY-012` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficSessionFilter.tsx:27](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficSessionFilter.tsx#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 98 | `TQ-QUERY-012` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficUsageWorkspace.tsx:141](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficUsageWorkspace.tsx#L141) | Cannot verify @tanstack/react-query#useQuery enabled |
| 99 | `TQ-QUERY-012` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficUserTokenFilter.tsx:32](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficUserTokenFilter.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 100 | `TQ-QUERY-012` | [src/modules/workspace/hooks/useWorkspaces.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/workspace/hooks/useWorkspaces.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 101 | `TQ-QUERY-012` | [src/modules/workspace/hooks/useWorkspaces.ts:52](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/workspace/hooks/useWorkspaces.ts#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 102 | `TQ-QUERY-012` | [src/routes/proxy.tsx:55](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/routes/proxy.tsx#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 103 | `TQ-QUERY-013` | [src/tests/performance/support/release-notes.tsx:117](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/performance/support/release-notes.tsx#L117) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 104 | `TQ-QUERY-013` | [src/tests/unit/clear-service-disabled-dialog.test.tsx:21](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/clear-service-disabled-dialog.test.tsx#L21) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 105 | `TQ-QUERY-013` | [src/tests/unit/gateway-tool-connections.test.tsx:61](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/gateway-tool-connections.test.tsx#L61) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 106 | `TQ-QUERY-014` | [src/modules/app-shell/components/DesktopAppearanceProvider.tsx:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/components/DesktopAppearanceProvider.tsx#L74) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 107 | `TQ-QUERY-014` | [src/modules/config/hooks/useAppConfig.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/config/hooks/useAppConfig.ts#L41) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 108 | `TQ-QUERY-014` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx:25](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx#L25) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 109 | `TQ-QUERY-015` | [src/modules/app-shell/components/DesktopAppearanceProvider.tsx:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/components/DesktopAppearanceProvider.tsx#L74) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 110 | `TQ-QUERY-015` | [src/modules/config/hooks/useAppConfig.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/config/hooks/useAppConfig.ts#L41) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 111 | `TQ-QUERY-015` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx:25](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx#L25) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 112 | `TQ-QUERY-016` | [src/modules/app-shell/components/DesktopAppearanceProvider.tsx:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/components/DesktopAppearanceProvider.tsx#L74) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 113 | `TQ-QUERY-016` | [src/modules/config/hooks/useAppConfig.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/config/hooks/useAppConfig.ts#L41) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 114 | `TQ-QUERY-016` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx:25](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx#L25) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 115 | `TQ-QUERY-017` | [src/modules/app-shell/components/DesktopAppearanceProvider.tsx:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/components/DesktopAppearanceProvider.tsx#L74) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 116 | `TQ-QUERY-017` | [src/modules/config/hooks/useAppConfig.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/config/hooks/useAppConfig.ts#L41) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 117 | `TQ-QUERY-017` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx:25](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx#L25) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 118 | `TQ-QUERY-019` | [src/modules/app-shell/components/DesktopAppearanceProvider.tsx:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/components/DesktopAppearanceProvider.tsx#L74) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 119 | `TQ-QUERY-019` | [src/modules/config/hooks/useAppConfig.ts:41](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/config/hooks/useAppConfig.ts#L41) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 120 | `TQ-QUERY-019` | [src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx:25](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/traffic-monitor/components/TrafficMonitorHeader.tsx#L25) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 121 | `TQ-ROUTER-004` | [src/modules/app-shell/routing/routes.ts:10](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/app-shell/routing/routes.ts#L10) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 122 | `TQ-ROUTER-004` | [src/tests/performance/support/renderer-updates.tsx:219](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/performance/support/renderer-updates.tsx#L219) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 123 | `TQ-ROUTER-004` | [src/tests/unit/traffic-source.test.tsx:67](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/traffic-source.test.tsx#L67) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 124 | `TQ-ROUTER-005` | [src/App.tsx:20](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/App.tsx#L20) | Cannot verify @tanstack/react-router#RouterProvider router |
| 125 | `TQ-ROUTER-005` | [src/tests/performance/support/renderer-updates.tsx:246](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/performance/support/renderer-updates.tsx#L246) | Cannot verify @tanstack/react-router#RouterProvider router |
| 126 | `TQ-ROUTER-005` | [src/tests/unit/traffic-source.test.tsx:71](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/traffic-source.test.tsx#L71) | Cannot verify @tanstack/react-router#RouterProvider router |
| 127 | `ZOD-001` | [scripts/acceptance/schema/verify-remote-event.mjs:100](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L100) | Unresolved argument of zod#z.record |
| 128 | `ZOD-001` | [scripts/acceptance/schema/verify-remote-event.mjs:105](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L105) | Unresolved argument of zod#z.record |
| 129 | `ZOD-015` | [scripts/acceptance/accounts/windows-credential-recovery.mjs:70](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/accounts/windows-credential-recovery.mjs#L70) | Unresolved argument of zod#z.union |
| 130 | `ZOD-017` | [src/tests/unit/macos-client-account-chain.test.ts:145](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/macos-client-account-chain.test.ts#L145) | Unresolved argument of zod#z.tuple |
| 131 | `ZOD-027` | [scripts/acceptance/diagnostics/operation-sentry.ts:118](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/diagnostics/operation-sentry.ts#L118) | Unresolved argument of zod#z.object |
| 132 | `ZOD-027` | [scripts/acceptance/schema/client-probe-mcp.mjs:34](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/client-probe-mcp.mjs#L34) | Unresolved argument of zod#z.object |
| 133 | `ZOD-027` | [scripts/acceptance/schema/client-probe-mcp.mjs:58](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/client-probe-mcp.mjs#L58) | Unresolved argument of zod#z.object |
| 134 | `ZOD-027` | [scripts/acceptance/schema/client-probe-mcp.mjs:59](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/client-probe-mcp.mjs#L59) | Unresolved argument of zod#z.object |
| 135 | `ZOD-027` | [scripts/acceptance/schema/live-client-relay.mjs:148](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/live-client-relay.mjs#L148) | Unresolved argument of zod#z.object |
| 136 | `ZOD-027` | [scripts/acceptance/schema/live-retry-relay.mjs:65](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/live-retry-relay.mjs#L65) | Unresolved argument of zod#z.object |
| 137 | `ZOD-027` | [scripts/acceptance/schema/live-retry-relay.mjs:66](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/live-retry-relay.mjs#L66) | Unresolved argument of zod#z.object |
| 138 | `ZOD-027` | [scripts/acceptance/schema/remote-sentry-relay.mjs:65](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/remote-sentry-relay.mjs#L65) | Unresolved argument of zod#z.object |
| 139 | `ZOD-027` | [scripts/acceptance/schema/remote-sentry-relay.mjs:66](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/remote-sentry-relay.mjs#L66) | Unresolved argument of zod#z.object |
| 140 | `ZOD-027` | [scripts/acceptance/schema/run-live.mjs:116](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L116) | Unresolved argument of zod#z.object |
| 141 | `ZOD-027` | [scripts/acceptance/schema/run-live.mjs:117](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L117) | Unresolved argument of zod#z.object |
| 142 | `ZOD-027` | [scripts/acceptance/schema/run-live.mjs:410](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L410) | Unresolved argument of zod#z.object |
| 143 | `ZOD-027` | [scripts/acceptance/schema/run-live.mjs:416](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L416) | Unresolved argument of zod#z.object |
| 144 | `ZOD-027` | [scripts/acceptance/schema/run-live.mjs:419](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L419) | Unresolved argument of zod#z.object |
| 145 | `ZOD-027` | [scripts/acceptance/schema/verify-remote-event.mjs:43](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L43) | Unresolved argument of zod#z.object |
| 146 | `ZOD-027` | [scripts/acceptance/schema/verify-remote-event.mjs:44](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L44) | Unresolved argument of zod#z.object |
| 147 | `ZOD-027` | [scripts/acceptance/schema/verify-remote-event.mjs:46](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L46) | Unresolved argument of zod#z.object |
| 148 | `ZOD-027` | [scripts/acceptance/schema/verify-remote-event.mjs:51](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L51) | Unresolved argument of zod#z.object |
| 149 | `ZOD-027` | [scripts/acceptance/schema/verify-remote-event.mjs:56](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L56) | Unresolved argument of zod#z.object |
| 150 | `ZOD-027` | [scripts/acceptance/schema/verify-remote-event.mjs:67](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L67) | Unresolved argument of zod#z.object |
| 151 | `ZOD-027` | [scripts/acceptance/schema/verify-remote-event.mjs:73](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L73) | Unresolved argument of zod#z.object |
| 152 | `ZOD-027` | [scripts/release/github-release-data.mjs:85](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/release/github-release-data.mjs#L85) | Unresolved argument of zod#z.object |
| 153 | `ZOD-027` | [src/modules/error-diagnostics/error-window.repository.ts:143](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/error-diagnostics/error-window.repository.ts#L143) | Unresolved argument of zod#z.object |
| 154 | `ZOD-027` | [src/modules/error-diagnostics/error-window.repository.ts:297](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/error-diagnostics/error-window.repository.ts#L297) | Unresolved argument of zod#z.object |
| 155 | `ZOD-027` | [src/shared/observability/observabilityConfig.ts:28](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/shared/observability/observabilityConfig.ts#L28) | Unresolved argument of zod#z.object |
| 156 | `ZOD-027` | [src/shared/observability/observabilityConfig.ts:29](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/shared/observability/observabilityConfig.ts#L29) | Unresolved argument of zod#z.object |
| 157 | `ZOD-027` | [src/tests/unit/tool-generation-failure-mappers.test.ts:99](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/tool-generation-failure-mappers.test.ts#L99) | Unresolved argument of zod#z.object |
| 158 | `ZOD-029` | [scripts/acceptance/schema/run-core-startup.mjs:19](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-core-startup.mjs#L19) | Unresolved argument of zod#z.enum |
| 159 | `ZOD-031` | [scripts/acceptance/accounts/windows-credential-recovery.mjs:71](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/accounts/windows-credential-recovery.mjs#L71) | Unresolved argument of zod#z.array |
| 160 | `ZOD-031` | [scripts/acceptance/schema/live-retry-relay.mjs:66](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/live-retry-relay.mjs#L66) | Unresolved argument of zod#z.array |
| 161 | `ZOD-031` | [scripts/acceptance/schema/run-live.mjs:409](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L409) | Unresolved argument of zod#z.array |
| 162 | `ZOD-031` | [scripts/acceptance/schema/run-live.mjs:414](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L414) | Unresolved argument of zod#z.array |
| 163 | `ZOD-031` | [scripts/acceptance/schema/run-live.mjs:419](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L419) | Unresolved argument of zod#z.array |
| 164 | `ZOD-031` | [scripts/acceptance/schema/verify-remote-event.mjs:46](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L46) | Unresolved argument of zod#z.array |
| 165 | `ZOD-031` | [scripts/acceptance/schema/verify-remote-event.mjs:47](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L47) | Unresolved argument of zod#z.array |
| 166 | `ZOD-031` | [scripts/acceptance/schema/verify-remote-event.mjs:72](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L72) | Unresolved argument of zod#z.array |
| 167 | `ZOD-031` | [src/modules/cloud-account/ipc/account-owner-event-pump.ts:87](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/cloud-account/ipc/account-owner-event-pump.ts#L87) | Unresolved argument of zod#z.array |
| 168 | `ZOD-031` | [src/modules/proxy-gateway/user-tokens/gateway-user-token.store.ts:127](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/proxy-gateway/user-tokens/gateway-user-token.store.ts#L127) | Unresolved argument of zod#z.array |
| 169 | `ZOD-056` | [scripts/acceptance/accounts/windows-credential-recovery.mjs:71](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/accounts/windows-credential-recovery.mjs#L71) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 170 | `ZOD-056` | [scripts/acceptance/diagnostics/operation-sentry.ts:120](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/diagnostics/operation-sentry.ts#L120) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 171 | `ZOD-056` | [scripts/acceptance/diagnostics/operation-sentry.ts:121](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/diagnostics/operation-sentry.ts#L121) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 172 | `ZOD-056` | [scripts/acceptance/schema/client-probe-mcp.mjs:34](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/client-probe-mcp.mjs#L34) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 173 | `ZOD-056` | [scripts/acceptance/schema/live-client-relay.mjs:149](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/live-client-relay.mjs#L149) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 174 | `ZOD-056` | [scripts/acceptance/schema/run-live.mjs:117](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L117) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 175 | `ZOD-056` | [scripts/acceptance/schema/run-live.mjs:117](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L117) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 176 | `ZOD-056` | [scripts/acceptance/schema/run-live.mjs:410](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L410) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 177 | `ZOD-056` | [scripts/acceptance/schema/run-live.mjs:410](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L410) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 178 | `ZOD-056` | [scripts/acceptance/schema/run-live.mjs:417](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L417) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 179 | `ZOD-056` | [scripts/acceptance/schema/run-live.mjs:418](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L418) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 180 | `ZOD-056` | [scripts/acceptance/schema/run-live.mjs:419](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L419) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 181 | `ZOD-056` | [scripts/acceptance/schema/run-live.mjs:419](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/run-live.mjs#L419) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 182 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:43](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L43) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 183 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:46](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L46) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 184 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:46](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L46) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 185 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:50](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L50) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 186 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:51](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L51) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 187 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:57](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L57) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 188 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:57](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L57) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 189 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:69](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L69) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 190 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:70](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L70) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 191 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:71](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L71) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 192 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:74](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L74) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 193 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:75](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L75) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 194 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:76](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L76) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 195 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:100](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L100) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 196 | `ZOD-056` | [scripts/acceptance/schema/verify-remote-event.mjs:105](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/acceptance/schema/verify-remote-event.mjs#L105) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 197 | `ZOD-056` | [scripts/release/deliver-release-assets.mjs:200](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/scripts/release/deliver-release-assets.mjs#L200) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 198 | `ZOD-056` | [src/modules/error-diagnostics/error-window.repository.ts:297](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/modules/error-diagnostics/error-window.repository.ts#L297) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 199 | `ZOD-056` | [src/shared/observability/observabilityConfig.ts:31](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/shared/observability/observabilityConfig.ts#L31) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 200 | `ZOD-056` | [src/shared/observability/observabilityConfig.ts:32](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/shared/observability/observabilityConfig.ts#L32) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 201 | `ZOD-056` | [src/tests/unit/macos-client-account-chain.test.ts:145](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/macos-client-account-chain.test.ts#L145) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 202 | `ZOD-056` | [src/tests/unit/tool-generation-failure-mappers.test.ts:99](https://github.com/Draculabo/AntigravityManager/blob/84d3208665dfcf7f43674c2312bb7eed16af32e3/src/tests/unit/tool-generation-failure-mappers.test.ts#L99) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3 | 0 | 4,171 | 76 | 0 |
| `vitest` | 4.1.8 | 0 | 0 | 0 | 3,294 |
| `@testing-library/react` | 16.3.0 | 0 | 1,281 | 0 | 242 |
| `@tanstack/react-query` | 5.90.11 | 0 | 568 | 49 | 0 |
| `react` | 19.2.0 | 0 | 563 | 0 | 0 |
| `react-i18next` | 16.3.5 | 0 | 0 | 0 | 202 |
| `drizzle-orm` | 0.45.2 | 0 | 168 | 7 | 0 |
| `fastify` | 5.8.4 | 0 | 21 | 52 | 30 |
| `@testing-library/user-event` | 14.6.1 | 0 | 78 | 0 | 0 |
| `axios` | 1.15.0 | 0 | 51 | 3 | 17 |
| `@tanstack/react-router` | 1.170.25 | 0 | 42 | 6 | 0 |
| `@nestjs/core` | 11.1.18 | 0 | 0 | 0 | 34 |
| `i18next` | 25.6.3 | 0 | 0 | 0 | 30 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 25 |
| `rxjs` | 7.8.2 | 0 | 22 | 0 | 0 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 19 |
| `date-fns` | 4.1.0 | 0 | 3 | 7 | 0 |
| `openai` | 7.45.1 | 0 | 3 | 2 | 0 |
| `react-dom` | 19.2.0 | 0 | 4 | 0 | 0 |
| `zustand` | 5.0.15 | 0 | 4 | 0 | 0 |
| `@sentry/node` | 10.36.0 | 0 | 0 | 0 | 3 |
| `@nestjs/microservices` | 11.1.18 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 11.1.18 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6,979** | **202** | **3,896** |

<details>
<summary>Results by rule (136 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 11 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 12 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 0 | 6 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 3 | 0 | 9 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 4 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 1 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 5 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 31 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 3 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 11 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 9 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 102 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 3 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 11 | 0 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 3 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 3 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 15 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 4 | 15 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 19 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 4 | 15 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 19 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 6 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 4 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 25 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 0 | 9 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 23 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 315 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 43 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 49 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 40 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 106 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 4 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 11 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 190 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 4 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 14 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 4 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 0 | 0 | 1 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 197 | 0 | 32 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 24 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 229 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 24 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 32 | 0 | 197 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 11 | 0 | 13 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 246 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 228 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 36 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 229 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 24 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 28 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 28 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 5 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 4 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 3 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 3 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 84 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 20 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 44 | 12 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 38 | 16 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 59 | 3 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 53 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 83 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 53 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 53 | 3 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 53 | 3 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 13 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 3 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 9 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 9 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 4 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1,001 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 831 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 232 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1,080 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 149 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 57 | 2 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 39 | 1 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 7 | 1 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 35 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 35 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 5 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 883 | 27 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 304 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 385 | 10 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2,414 | 34 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.1.18 (rules cover 12.x), `@nestjs/microservices` 11.1.18 (rules cover 12.x), `@nestjs/platform-fastify` 11.1.18 (rules cover 12.x), `@sentry/node` 10.36.0 (rules cover 11.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `i18next` 25.6.3 (rules cover 27.x), `react-i18next` 16.3.5 (rules cover 18.x), `vite` 7.3.7 (rules cover 8.x), `vitest` 4.1.8 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 136 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/lang-json`, `@draculabo/sysinfo-process-enhanced`, `@electron-forge/cli`, `@electron-forge/maker-deb`, `@electron-forge/maker-dmg`, `@electron-forge/maker-rpm`, `@electron-forge/maker-squirrel`, `@electron-forge/maker-wix`, `@electron-forge/maker-zip`, `@electron-forge/plugin-auto-unpack-natives`, `@electron-forge/plugin-fuses`, `@electron-forge/plugin-vite`, `@electron-forge/publisher-github`, `@electron-forge/shared-types`, `@electron/asar`, `@electron/fuses`, `@electron/rebuild`, `@eslint/compat`, `@eslint/js`, `@fastify/multipart`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@icons-pack/react-simple-icons`, `@microsoft/clarity`, `@napi-rs/keyring`, `@nestjs/common`, `@nestjs/platform-express`, `@orpc/client`, `@orpc/server`, `@pengx17/electron-forge-maker-appimage`, `@playwright/test`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@sentry/electron`, `@sentry/integrations`, `@sentry/vite-plugin`, `@swc/core`, `@tailwindcss/vite`, `@tanstack/react-router-devtools`, `@tanstack/react-virtual`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@types/better-sqlite3`, `@types/electron-squirrel-startup`, `@types/eslint-config-prettier`, `@types/lodash-es`, `@types/node`, `@types/proxy-from-env`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/uuid`, `@types/ws`, `@uiw/react-codemirror`, `@vercel/nft`, `@vitest/coverage-v8`, `acorn`, `babel-plugin-react-compiler`, `better-sqlite3`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `code-inspector-plugin`, `commander`, `conventional-changelog-conventionalcommits`, `cross-spawn`, `electron`, `electron-builder`, `electron-devtools-installer`, `electron-packager-languages`, `electron-playwright-helpers`, `electron-squirrel-startup`, `electron-updater`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-unused-imports`, `globals`, `happy-dom`, `https-proxy-agent`, `i18next-browser-languagedetector`, `icon-gen`, `jsdom`, `jsonc-parser`, `jszip`, `keytar`, `koffi`, `lefthook`, `lodash-es`, `lucide-react`, `node-addon-api`, `prettier`, `prettier-plugin-tailwindcss`, `proxy-from-env`, `react-error-boundary`, `react-markdown`, `react-scan`, `reflect-metadata`, `remark-gfm`, `semantic-release`, `semantic-release-config-gitmoji`, `semver`, `sharp`, `smol-toml`, `tailwind-merge`, `tailwindcss-animate`, `ts-node`, `typescript`, `typescript-eslint`, `undici`, `unplugin-swc`, `uuid`, `winston`, `winston-daily-rotate-file`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Draculabo/AntigravityManager.git
cd AntigravityManager
git checkout 84d3208665dfcf7f43674c2312bb7eed16af32e3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
