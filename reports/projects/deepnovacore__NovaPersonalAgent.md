# deepnovacore/NovaPersonalAgent

The scan reported no problems. 206 of the 5,288 checks stayed open.

| | |
|---|---|
| Project | [deepnovacore/NovaPersonalAgent](https://github.com/deepnovacore/NovaPersonalAgent) |
| Commit | [`1b2e795`](https://github.com/deepnovacore/NovaPersonalAgent/tree/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,837 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,288 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,071 | The code follows the rule |
| Open | 206 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **5,288** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [deepnovacore__NovaPersonalAgent.csv.gz](deepnovacore__NovaPersonalAgent.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 174 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **206** | |

<details>
<summary>All 206 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-002` | [relay/src/crypto.ts:34](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L34) | Unresolved argument of jose#importJWK |
| 2 | `JOSE-002` | [relay/src/crypto.ts:52](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L52) | Unresolved argument of jose#importJWK |
| 3 | `JOSE-002` | [relay/src/crypto.ts:66](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L66) | Unresolved argument of jose#importJWK |
| 4 | `JOSE-002` | [relay/src/crypto.ts:107](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L107) | Unresolved argument of jose#importJWK |
| 5 | `JOSE-002` | [relay/src/crypto.ts:134](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L134) | Unresolved argument of jose#importJWK |
| 6 | `JOSE-002` | [relay/src/crypto.ts:137](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L137) | Unresolved argument of jose#importJWK |
| 7 | `JOSE-002` | [relay/test/security.test.ts:24](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/test/security.test.ts#L24) | Unresolved argument of jose#importJWK |
| 8 | `JOSE-003` | [relay/src/crypto.ts:34](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L34) | Unresolved argument of jose#CompactSign |
| 9 | `JOSE-003` | [relay/src/crypto.ts:52](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L52) | Unresolved argument of jose#CompactSign |
| 10 | `JOSE-003` | [relay/src/crypto.ts:66](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L66) | Unresolved argument of jose#CompactSign |
| 11 | `JOSE-003` | [relay/src/crypto.ts:107](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L107) | Unresolved argument of jose#CompactSign |
| 12 | `JOSE-004` | [push-gateway/test/native-crypto-checks.mjs:21](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/push-gateway/test/native-crypto-checks.mjs#L21) | Unresolved argument of jose#CompactEncrypt |
| 13 | `JOSE-004` | [relay/src/crypto.ts:121](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L121) | Unresolved argument of jose#CompactEncrypt |
| 14 | `JOSE-004` | [relay/src/crypto.ts:133](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/relay/src/crypto.ts#L133) | Unresolved argument of jose#CompactEncrypt |
| 15 | `JOSE-006` | [clients/desktop/src/main/chatgpt-auth.mjs:14](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/main/chatgpt-auth.mjs#L14) | Cannot verify jose#createLocalJWKSet keys |
| 16 | `JOSE-011` | [push-gateway/src/providers.ts:28](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/push-gateway/src/providers.ts#L28) | A condition decides whether jose#SignJWT runs |
| 17 | `JOSE-011` | [push-gateway/src/providers.ts:72](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/push-gateway/src/providers.ts#L72) | A condition decides whether jose#SignJWT runs |
| 18 | `REACT-001` | [clients/desktop/src/renderer/react/chat/markdown.tsx:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/chat/markdown.tsx#L35) | A condition decides whether react#default.createElement runs |
| 19 | `REACT-001` | [clients/desktop/src/renderer/react/chat/markdown.tsx:37](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/chat/markdown.tsx#L37) | A condition decides whether react#default.createElement runs |
| 20 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:431](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L431) | A condition decides whether react#createElement runs |
| 21 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:485](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L485) | A condition decides whether react#createElement runs |
| 22 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:488](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L488) | A condition decides whether react#createElement runs |
| 23 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:521](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L521) | A condition decides whether react#createElement runs |
| 24 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:523](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L523) | A condition decides whether react#createElement runs |
| 25 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:529](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L529) | A condition decides whether react#createElement runs |
| 26 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:532](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L532) | A condition decides whether react#createElement runs |
| 27 | `REACT-002` | [clients/desktop/src/renderer/react/theme.tsx:14](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/theme.tsx#L14) | A condition decides whether react#cloneElement runs |
| 28 | `REACT-002` | [clients/desktop/src/renderer/react/theme.tsx:14](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/theme.tsx#L14) | A condition decides whether react#cloneElement runs |
| 29 | `REACT-013` | [clients/desktop/src/renderer/react/orchestration/context.tsx:16](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/orchestration/context.tsx#L16) | Unresolved argument of react#useSyncExternalStore |
| 30 | `REACT-013` | [clients/desktop/src/renderer/react/shell.tsx:28](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/shell.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 31 | `REACT-013` | [clients/desktop/src/renderer/react/tasks/schedule-editor.tsx:7](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/tasks/schedule-editor.tsx#L7) | Unresolved argument of react#useSyncExternalStore |
| 32 | `REACT-013` | [clients/desktop/src/renderer/react/workbench.tsx:57](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/workbench.tsx#L57) | Unresolved argument of react#useSyncExternalStore |
| 33 | `REACT-013` | [clients/desktop/test/react-fixtures/orch.tsx:22](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/test/react-fixtures/orch.tsx#L22) | Unresolved argument of react#useSyncExternalStore |
| 34 | `REACT-014` | [clients/desktop/src/renderer/react/orchestration/context.tsx:16](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/orchestration/context.tsx#L16) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-014` | [clients/desktop/src/renderer/react/shell.tsx:28](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/shell.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 36 | `REACT-014` | [clients/desktop/src/renderer/react/tasks/schedule-editor.tsx:7](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/tasks/schedule-editor.tsx#L7) | Unresolved argument of react#useSyncExternalStore |
| 37 | `REACT-014` | [clients/desktop/src/renderer/react/workbench.tsx:57](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/workbench.tsx#L57) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-014` | [clients/desktop/test/react-fixtures/orch.tsx:22](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/test/react-fixtures/orch.tsx#L22) | Unresolved argument of react#useSyncExternalStore |
| 39 | `REACT-016` | [clients/desktop/src/renderer/react/chat.tsx:112](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/chat.tsx#L112) | Unresolved argument of react#useLayoutEffect |
| 40 | `REACT-018` | [clients/desktop/src/renderer/react/settings.tsx:73](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L73) | Unresolved argument of react#useEffect |
| 41 | `REACT-DOM-003` | [clients/desktop/src/renderer/react/ui/pending-delete.tsx:116](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/ui/pending-delete.tsx#L116) | A condition decides whether react-dom#createPortal runs |
| 42 | `REACT-DOM-003` | [clients/desktop/src/renderer/react/workbench.tsx:215](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/workbench.tsx#L215) | A condition decides whether react-dom#createPortal runs |
| 43 | `ZOD-001` | [runtime/src/memory-substrate/life-operations.ts:145](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/life-operations.ts#L145) | A condition decides whether zod#z.record runs |
| 44 | `ZOD-001` | [runtime/src/memory-substrate/markdown-repository.ts:60](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/markdown-repository.ts#L60) | A condition decides whether zod#z.record runs |
| 45 | `ZOD-017` | [runtime/src/executors/computer-worker.ts:57](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L57) | A condition decides whether zod#z.tuple runs |
| 46 | `ZOD-027` | [runtime/src/connectors/composio/index.ts:304](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/composio/index.ts#L304) | A condition decides whether zod#z.object runs |
| 47 | `ZOD-027` | [runtime/src/executors/computer-worker.ts:42](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L42) | A condition decides whether zod#z.object runs |
| 48 | `ZOD-027` | [runtime/src/executors/computer-worker.ts:67](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L67) | A condition decides whether zod#z.object runs |
| 49 | `ZOD-027` | [runtime/src/knowledge/service.ts:283](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/knowledge/service.ts#L283) | Unresolved argument of zod#z.object |
| 50 | `ZOD-027` | [runtime/src/memory-substrate/migration.ts:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/migration.ts#L35) | A condition decides whether zod#z.object runs |
| 51 | `ZOD-027` | [runtime/src/memory-substrate/purge.ts:77](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/purge.ts#L77) | A condition decides whether zod#z.object runs |
| 52 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:99](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L99) | A condition decides whether zod#z.object runs |
| 53 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:107](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L107) | A condition decides whether zod#z.object runs |
| 54 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:114](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L114) | A condition decides whether zod#z.object runs |
| 55 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:119](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L119) | A condition decides whether zod#z.object runs |
| 56 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:125](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L125) | A condition decides whether zod#z.object runs |
| 57 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:133](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L133) | A condition decides whether zod#z.object runs |
| 58 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:138](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L138) | A condition decides whether zod#z.object runs |
| 59 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:151](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L151) | A condition decides whether zod#z.object runs |
| 60 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:163](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L163) | A condition decides whether zod#z.object runs |
| 61 | `ZOD-027` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | A condition decides whether zod#z.object runs |
| 62 | `ZOD-027` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | A condition decides whether zod#z.object runs |
| 63 | `ZOD-027` | [runtime/src/personal-agent/computer-use/session.ts:149](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L149) | A condition decides whether zod#z.object runs |
| 64 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3416](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3416) | A condition decides whether zod#z.object runs |
| 65 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3419](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3419) | A condition decides whether zod#z.object runs |
| 66 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3420](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3420) | A condition decides whether zod#z.object runs |
| 67 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3434](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3434) | A condition decides whether zod#z.object runs |
| 68 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3438](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3438) | A condition decides whether zod#z.object runs |
| 69 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3445](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3445) | A condition decides whether zod#z.object runs |
| 70 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3452](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3452) | A condition decides whether zod#z.object runs |
| 71 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3457](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3457) | A condition decides whether zod#z.object runs |
| 72 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3466](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3466) | A condition decides whether zod#z.object runs |
| 73 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3467](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3467) | A condition decides whether zod#z.object runs |
| 74 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3510](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3510) | A condition decides whether zod#z.object runs |
| 75 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3526](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3526) | A condition decides whether zod#z.object runs |
| 76 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3527](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3527) | A condition decides whether zod#z.object runs |
| 77 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3528](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3528) | A condition decides whether zod#z.object runs |
| 78 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3530](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3530) | A condition decides whether zod#z.object runs |
| 79 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | A condition decides whether zod#z.object runs |
| 80 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3550](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3550) | A condition decides whether zod#z.object runs |
| 81 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3551](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3551) | A condition decides whether zod#z.object runs |
| 82 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3552](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3552) | A condition decides whether zod#z.object runs |
| 83 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3553](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3553) | A condition decides whether zod#z.object runs |
| 84 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3554](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3554) | A condition decides whether zod#z.object runs |
| 85 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3555](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3555) | A condition decides whether zod#z.object runs |
| 86 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3557](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3557) | A condition decides whether zod#z.object runs |
| 87 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3561](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3561) | A condition decides whether zod#z.object runs |
| 88 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3562](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3562) | A condition decides whether zod#z.object runs |
| 89 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3564](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3564) | A condition decides whether zod#z.object runs |
| 90 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3572](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3572) | A condition decides whether zod#z.object runs |
| 91 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3573](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3573) | A condition decides whether zod#z.object runs |
| 92 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3574](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3574) | A condition decides whether zod#z.object runs |
| 93 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3575](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3575) | A condition decides whether zod#z.object runs |
| 94 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3576](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3576) | A condition decides whether zod#z.object runs |
| 95 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3589](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3589) | A condition decides whether zod#z.object runs |
| 96 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3605](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3605) | A condition decides whether zod#z.object runs |
| 97 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3609](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3609) | A condition decides whether zod#z.object runs |
| 98 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3614](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3614) | A condition decides whether zod#z.object runs |
| 99 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3619](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3619) | A condition decides whether zod#z.object runs |
| 100 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3624](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3624) | A condition decides whether zod#z.object runs |
| 101 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3632](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3632) | A condition decides whether zod#z.object runs |
| 102 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3683](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3683) | A condition decides whether zod#z.object runs |
| 103 | `ZOD-027` | [runtime/src/personal-agent/workbench-store.ts:144](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/workbench-store.ts#L144) | A condition decides whether zod#z.object runs |
| 104 | `ZOD-027` | [runtime/src/realtime/sglang-native.ts:112](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/realtime/sglang-native.ts#L112) | A condition decides whether zod#z.object runs |
| 105 | `ZOD-029` | [runtime/src/connectors/macos/reader.ts:31](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/macos/reader.ts#L31) | A condition decides whether zod#z.enum runs |
| 106 | `ZOD-029` | [runtime/src/memory-substrate/source-operations.ts:163](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L163) | A condition decides whether zod#z.enum runs |
| 107 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3470](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3470) | A condition decides whether zod#z.enum runs |
| 108 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3487](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3487) | A condition decides whether zod#z.enum runs |
| 109 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3510](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3510) | A condition decides whether zod#z.enum runs |
| 110 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | A condition decides whether zod#z.enum runs |
| 111 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3557](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3557) | A condition decides whether zod#z.enum runs |
| 112 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3574](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3574) | A condition decides whether zod#z.enum runs |
| 113 | `ZOD-031` | [runtime/src/memory-substrate/explicit-memory.ts:50](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/explicit-memory.ts#L50) | A condition decides whether zod#z.array runs |
| 114 | `ZOD-031` | [runtime/src/memory-substrate/message-window.ts:86](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/message-window.ts#L86) | A condition decides whether zod#z.array runs |
| 115 | `ZOD-031` | [runtime/src/memory-substrate/purge.ts:77](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/purge.ts#L77) | A condition decides whether zod#z.array runs |
| 116 | `ZOD-031` | [runtime/src/memory-substrate/resource.ts:441](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/resource.ts#L441) | Unresolved argument of zod#z.array |
| 117 | `ZOD-031` | [runtime/src/memory-substrate/store.ts:223](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/store.ts#L223) | A condition decides whether zod#z.array runs |
| 118 | `ZOD-031` | [runtime/src/memory-substrate/store.ts:347](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/store.ts#L347) | A condition decides whether zod#z.array runs |
| 119 | `ZOD-031` | [runtime/src/memory-substrate/store.ts:443](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/store.ts#L443) | A condition decides whether zod#z.array runs |
| 120 | `ZOD-031` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | A condition decides whether zod#z.array runs |
| 121 | `ZOD-031` | [runtime/src/personal-agent/host.ts:3530](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3530) | A condition decides whether zod#z.array runs |
| 122 | `ZOD-031` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | A condition decides whether zod#z.array runs |
| 123 | `ZOD-031` | [runtime/src/personal-agent/host.ts:3574](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3574) | A condition decides whether zod#z.array runs |
| 124 | `ZOD-056` | [runtime/src/connectors/composio/index.ts:304](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/composio/index.ts#L304) | A condition decides whether zod#z.string runs |
| 125 | `ZOD-056` | [runtime/src/connectors/github/client.ts:93](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/github/client.ts#L93) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 126 | `ZOD-056` | [runtime/src/connectors/github/client.ts:100](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/github/client.ts#L100) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 127 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:42](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L42) | A condition decides whether zod#z.string runs |
| 128 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:42](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L42) | A condition decides whether zod#z.string runs |
| 129 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:57](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L57) | A condition decides whether zod#z.number runs |
| 130 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:57](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L57) | A condition decides whether zod#z.number runs |
| 131 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:67](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L67) | A condition decides whether zod#z.string runs |
| 132 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:67](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L67) | A condition decides whether zod#z.boolean runs |
| 133 | `ZOD-056` | [runtime/src/memory-substrate/life-operations.ts:145](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/life-operations.ts#L145) | A condition decides whether zod#z.string runs |
| 134 | `ZOD-056` | [runtime/src/memory-substrate/markdown-repository.ts:60](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/markdown-repository.ts#L60) | A condition decides whether zod#z.string runs |
| 135 | `ZOD-056` | [runtime/src/memory-substrate/migration.ts:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/migration.ts#L35) | A condition decides whether zod#z.string runs |
| 136 | `ZOD-056` | [runtime/src/memory-substrate/migration.ts:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/migration.ts#L35) | A condition decides whether zod#z.string runs |
| 137 | `ZOD-056` | [runtime/src/memory-substrate/migration.ts:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/migration.ts#L35) | A condition decides whether zod#z.string runs |
| 138 | `ZOD-056` | [runtime/src/memory-substrate/purge.ts:77](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/purge.ts#L77) | A condition decides whether zod#z.string runs |
| 139 | `ZOD-056` | [runtime/src/memory-substrate/source-operations.ts:99](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L99) | A condition decides whether zod#z.number runs |
| 140 | `ZOD-056` | [runtime/src/memory-substrate/source-operations.ts:151](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L151) | A condition decides whether zod#z.number runs |
| 141 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | A condition decides whether zod#z.string runs |
| 142 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | A condition decides whether zod#z.string runs |
| 143 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | A condition decides whether zod#z.string runs |
| 144 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | A condition decides whether zod#z.boolean runs |
| 145 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:149](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L149) | A condition decides whether zod#z.string runs |
| 146 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:149](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L149) | A condition decides whether zod#z.string runs |
| 147 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3419](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3419) | A condition decides whether zod#z.string runs |
| 148 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3420](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3420) | A condition decides whether zod#z.string runs |
| 149 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3420](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3420) | A condition decides whether zod#z.boolean runs |
| 150 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3438](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3438) | A condition decides whether zod#z.number runs |
| 151 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3445](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3445) | A condition decides whether zod#z.string runs |
| 152 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3445](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3445) | A condition decides whether zod#z.number runs |
| 153 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3452](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3452) | A condition decides whether zod#z.number runs |
| 154 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3457](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3457) | A condition decides whether zod#z.string runs |
| 155 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3457](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3457) | A condition decides whether zod#z.number runs |
| 156 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3467](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3467) | A condition decides whether zod#z.string runs |
| 157 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3467](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3467) | A condition decides whether zod#z.string runs |
| 158 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3467](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3467) | A condition decides whether zod#z.number runs |
| 159 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3476](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3476) | A condition decides whether zod#z.number runs |
| 160 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3487](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3487) | A condition decides whether zod#z.string runs |
| 161 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3487](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3487) | A condition decides whether zod#z.string runs |
| 162 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3510](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3510) | A condition decides whether zod#z.string runs |
| 163 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3526](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3526) | A condition decides whether zod#z.string runs |
| 164 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3526](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3526) | A condition decides whether zod#z.string runs |
| 165 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3526](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3526) | A condition decides whether zod#z.string runs |
| 166 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3527](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3527) | A condition decides whether zod#z.string runs |
| 167 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3527](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3527) | A condition decides whether zod#z.string runs |
| 168 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3527](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3527) | A condition decides whether zod#z.boolean runs |
| 169 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3528](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3528) | A condition decides whether zod#z.string runs |
| 170 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3528](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3528) | A condition decides whether zod#z.string runs |
| 171 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3528](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3528) | A condition decides whether zod#z.boolean runs |
| 172 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3530](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3530) | A condition decides whether zod#z.string runs |
| 173 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | A condition decides whether zod#z.string runs |
| 174 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | A condition decides whether zod#z.string runs |
| 175 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3550](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3550) | A condition decides whether zod#z.boolean runs |
| 176 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3551](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3551) | A condition decides whether zod#z.boolean runs |
| 177 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3552](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3552) | A condition decides whether zod#z.string runs |
| 178 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3553](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3553) | A condition decides whether zod#z.boolean runs |
| 179 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3554](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3554) | A condition decides whether zod#z.string runs |
| 180 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3555](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3555) | A condition decides whether zod#z.string runs |
| 181 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3557](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3557) | A condition decides whether zod#z.string runs |
| 182 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3561](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3561) | A condition decides whether zod#z.string runs |
| 183 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3562](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3562) | A condition decides whether zod#z.string runs |
| 184 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3564](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3564) | A condition decides whether zod#z.string runs |
| 185 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3572](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3572) | A condition decides whether zod#z.string runs |
| 186 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3574](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3574) | A condition decides whether zod#z.string runs |
| 187 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3575](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3575) | A condition decides whether zod#z.string runs |
| 188 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3575](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3575) | A condition decides whether zod#z.number runs |
| 189 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3576](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3576) | A condition decides whether zod#z.number runs |
| 190 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3589](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3589) | A condition decides whether zod#z.string runs |
| 191 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3605](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3605) | A condition decides whether zod#z.string runs |
| 192 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3609](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3609) | A condition decides whether zod#z.string runs |
| 193 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3619](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3619) | A condition decides whether zod#z.string runs |
| 194 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3624](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3624) | A condition decides whether zod#z.string runs |
| 195 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3624](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3624) | A condition decides whether zod#z.number runs |
| 196 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3624](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3624) | A condition decides whether zod#z.boolean runs |
| 197 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3632](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3632) | A condition decides whether zod#z.string runs |
| 198 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3683](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3683) | A condition decides whether zod#z.string runs |
| 199 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3683](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3683) | A condition decides whether zod#z.string runs |
| 200 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3704](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3704) | A condition decides whether zod#z.number runs |
| 201 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3704](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3704) | A condition decides whether zod#z.number runs |
| 202 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3704](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3704) | A condition decides whether zod#z.boolean runs |
| 203 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3704](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3704) | A condition decides whether zod#z.boolean runs |
| 204 | `ZOD-056` | [runtime/src/personal-agent/understanding-products.ts:33](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/understanding-products.ts#L33) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 205 | `ZOD-056` | [runtime/src/realtime/sglang-native.ts:118](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/realtime/sglang-native.ts#L118) | A condition decides whether zod#z.string runs |
| 206 | `ZOD-056` | [runtime/src/realtime/sglang-native.ts:123](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/realtime/sglang-native.ts#L123) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3 | 0 | 4,556 | 164 | 4 |
| `react` | 19.3.1 | 0 | 466 | 23 | 0 |
| `jose` | 6.2.10 | 0 | 36 | 17 | 7 |
| `react-dom` | 19.3.1 | 0 | 11 | 2 | 0 |
| `pg` | 8.11.3 | 0 | 1 | 0 | 0 |
| `playwright` | 1.63.0 | 0 | 1 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,071** | **206** | **11** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 7 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 4 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 3 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 1 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 7 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 32 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 9 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 5 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 5 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 186 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 20 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 234 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 11 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 91 | 2 | 4 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 24 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 3 | 1 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 40 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 40 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1,078 | 59 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 373 | 8 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 554 | 11 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2,341 | 83 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@testing-library/react`, `@testing-library/user-event` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@agentclientprotocol/sdk`, `@computer-use/libnut`, `@livekit/agents`, `@livekit/local-inference`, `@livekit/rtc-node`, `@midscene/computer`, `@midscene/core`, `@midscene/shared`, `@modelcontextprotocol/sdk`, `@radix-ui/themes`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `better-sqlite3`, `electron`, `electron-builder`, `esbuild`, `eslint`, `jsdom`, `jszip`, `lucide-react`, `mammoth`, `mem0ai`, `node-api-headers`, `pdfjs-dist`, `pinyin-pro`, `qrcode`, `saxes`, `sharp`, `sherpa-onnx`, `smol-toml`, `tar-stream`, `tsx`, `typescript`, `typescript-eslint`, `unbzip2-stream`, `undici`, `voicemem`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/deepnovacore/NovaPersonalAgent.git
cd NovaPersonalAgent
git checkout 1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
