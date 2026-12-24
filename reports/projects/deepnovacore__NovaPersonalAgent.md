# deepnovacore/NovaPersonalAgent

The scan reported no problems. 206 of the 5,288 checks stayed open.

| | |
|---|---|
| Project | [deepnovacore/NovaPersonalAgent](https://github.com/deepnovacore/NovaPersonalAgent) |
| Commit | [`1b2e795`](https://github.com/deepnovacore/NovaPersonalAgent/tree/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 1,837 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,288 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,075 | The code follows the rule |
| Open | 206 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **5,288** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [deepnovacore__NovaPersonalAgent.csv.gz](deepnovacore__NovaPersonalAgent.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 206 | It is only known when the program runs, or the call sits behind a condition about the same value. |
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
| 16 | `JOSE-011` | [push-gateway/src/providers.ts:28](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/push-gateway/src/providers.ts#L28) | Unresolved argument of jose#SignJWT |
| 17 | `JOSE-011` | [push-gateway/src/providers.ts:72](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/push-gateway/src/providers.ts#L72) | Unresolved argument of jose#SignJWT |
| 18 | `REACT-001` | [clients/desktop/src/renderer/react/chat/markdown.tsx:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/chat/markdown.tsx#L35) | Unresolved argument of react#default.createElement |
| 19 | `REACT-001` | [clients/desktop/src/renderer/react/chat/markdown.tsx:37](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/chat/markdown.tsx#L37) | Unresolved argument of react#default.createElement |
| 20 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:431](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L431) | Unresolved argument of react#createElement |
| 21 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:485](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L485) | Unresolved argument of react#createElement |
| 22 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:488](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L488) | Unresolved argument of react#createElement |
| 23 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:521](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L521) | Unresolved argument of react#createElement |
| 24 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:523](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L523) | Unresolved argument of react#createElement |
| 25 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:529](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L529) | Unresolved argument of react#createElement |
| 26 | `REACT-001` | [clients/desktop/src/renderer/react/settings.tsx:532](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/settings.tsx#L532) | Unresolved argument of react#createElement |
| 27 | `REACT-002` | [clients/desktop/src/renderer/react/theme.tsx:14](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/theme.tsx#L14) | Unresolved argument of react#cloneElement |
| 28 | `REACT-002` | [clients/desktop/src/renderer/react/theme.tsx:14](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/theme.tsx#L14) | Unresolved argument of react#cloneElement |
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
| 41 | `REACT-DOM-003` | [clients/desktop/src/renderer/react/ui/pending-delete.tsx:116](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/ui/pending-delete.tsx#L116) | Unresolved argument of react-dom#createPortal |
| 42 | `REACT-DOM-003` | [clients/desktop/src/renderer/react/workbench.tsx:215](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/clients/desktop/src/renderer/react/workbench.tsx#L215) | Unresolved argument of react-dom#createPortal |
| 43 | `ZOD-001` | [runtime/src/memory-substrate/life-operations.ts:145](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/life-operations.ts#L145) | Unresolved argument of zod#z.record |
| 44 | `ZOD-001` | [runtime/src/memory-substrate/markdown-repository.ts:60](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/markdown-repository.ts#L60) | Unresolved argument of zod#z.record |
| 45 | `ZOD-017` | [runtime/src/executors/computer-worker.ts:57](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L57) | Unresolved argument of zod#z.tuple |
| 46 | `ZOD-027` | [runtime/src/connectors/composio/index.ts:304](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/composio/index.ts#L304) | Unresolved argument of zod#z.object |
| 47 | `ZOD-027` | [runtime/src/executors/computer-worker.ts:42](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L42) | Unresolved argument of zod#z.object |
| 48 | `ZOD-027` | [runtime/src/executors/computer-worker.ts:67](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L67) | Unresolved argument of zod#z.object |
| 49 | `ZOD-027` | [runtime/src/knowledge/service.ts:283](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/knowledge/service.ts#L283) | Unresolved argument of zod#z.object |
| 50 | `ZOD-027` | [runtime/src/memory-substrate/migration.ts:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/migration.ts#L35) | Unresolved argument of zod#z.object |
| 51 | `ZOD-027` | [runtime/src/memory-substrate/purge.ts:77](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/purge.ts#L77) | Unresolved argument of zod#z.object |
| 52 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:99](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L99) | Unresolved argument of zod#z.object |
| 53 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:107](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L107) | Unresolved argument of zod#z.object |
| 54 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:114](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L114) | Unresolved argument of zod#z.object |
| 55 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:119](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L119) | Unresolved argument of zod#z.object |
| 56 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:125](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L125) | Unresolved argument of zod#z.object |
| 57 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:133](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L133) | Unresolved argument of zod#z.object |
| 58 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:138](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L138) | Unresolved argument of zod#z.object |
| 59 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:151](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L151) | Unresolved argument of zod#z.object |
| 60 | `ZOD-027` | [runtime/src/memory-substrate/source-operations.ts:163](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L163) | Unresolved argument of zod#z.object |
| 61 | `ZOD-027` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | Unresolved argument of zod#z.object |
| 62 | `ZOD-027` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | Unresolved argument of zod#z.object |
| 63 | `ZOD-027` | [runtime/src/personal-agent/computer-use/session.ts:149](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L149) | Unresolved argument of zod#z.object |
| 64 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3416](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3416) | Unresolved argument of zod#z.object |
| 65 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3419](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3419) | Unresolved argument of zod#z.object |
| 66 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3420](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3420) | Unresolved argument of zod#z.object |
| 67 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3434](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3434) | Unresolved argument of zod#z.object |
| 68 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3438](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3438) | Unresolved argument of zod#z.object |
| 69 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3445](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3445) | Unresolved argument of zod#z.object |
| 70 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3452](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3452) | Unresolved argument of zod#z.object |
| 71 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3457](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3457) | Unresolved argument of zod#z.object |
| 72 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3466](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3466) | Unresolved argument of zod#z.object |
| 73 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3467](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3467) | Unresolved argument of zod#z.object |
| 74 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3510](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3510) | Unresolved argument of zod#z.object |
| 75 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3526](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3526) | Unresolved argument of zod#z.object |
| 76 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3527](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3527) | Unresolved argument of zod#z.object |
| 77 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3528](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3528) | Unresolved argument of zod#z.object |
| 78 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3530](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3530) | Unresolved argument of zod#z.object |
| 79 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | Unresolved argument of zod#z.object |
| 80 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3550](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3550) | Unresolved argument of zod#z.object |
| 81 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3551](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3551) | Unresolved argument of zod#z.object |
| 82 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3552](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3552) | Unresolved argument of zod#z.object |
| 83 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3553](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3553) | Unresolved argument of zod#z.object |
| 84 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3554](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3554) | Unresolved argument of zod#z.object |
| 85 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3555](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3555) | Unresolved argument of zod#z.object |
| 86 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3557](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3557) | Unresolved argument of zod#z.object |
| 87 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3561](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3561) | Unresolved argument of zod#z.object |
| 88 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3562](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3562) | Unresolved argument of zod#z.object |
| 89 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3564](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3564) | Unresolved argument of zod#z.object |
| 90 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3572](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3572) | Unresolved argument of zod#z.object |
| 91 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3573](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3573) | Unresolved argument of zod#z.object |
| 92 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3574](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3574) | Unresolved argument of zod#z.object |
| 93 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3575](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3575) | Unresolved argument of zod#z.object |
| 94 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3576](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3576) | Unresolved argument of zod#z.object |
| 95 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3589](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3589) | Unresolved argument of zod#z.object |
| 96 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3605](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3605) | Unresolved argument of zod#z.object |
| 97 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3609](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3609) | Unresolved argument of zod#z.object |
| 98 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3614](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3614) | Unresolved argument of zod#z.object |
| 99 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3619](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3619) | Unresolved argument of zod#z.object |
| 100 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3624](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3624) | Unresolved argument of zod#z.object |
| 101 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3632](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3632) | Unresolved argument of zod#z.object |
| 102 | `ZOD-027` | [runtime/src/personal-agent/host.ts:3683](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3683) | Unresolved argument of zod#z.object |
| 103 | `ZOD-027` | [runtime/src/personal-agent/workbench-store.ts:144](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/workbench-store.ts#L144) | Unresolved argument of zod#z.object |
| 104 | `ZOD-027` | [runtime/src/realtime/sglang-native.ts:112](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/realtime/sglang-native.ts#L112) | Unresolved argument of zod#z.object |
| 105 | `ZOD-029` | [runtime/src/connectors/macos/reader.ts:31](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/macos/reader.ts#L31) | Unresolved argument of zod#z.enum |
| 106 | `ZOD-029` | [runtime/src/memory-substrate/source-operations.ts:163](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L163) | Unresolved argument of zod#z.enum |
| 107 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3470](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3470) | Unresolved argument of zod#z.enum |
| 108 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3487](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3487) | Unresolved argument of zod#z.enum |
| 109 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3510](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3510) | Unresolved argument of zod#z.enum |
| 110 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | Unresolved argument of zod#z.enum |
| 111 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3557](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3557) | Unresolved argument of zod#z.enum |
| 112 | `ZOD-029` | [runtime/src/personal-agent/host.ts:3574](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3574) | Unresolved argument of zod#z.enum |
| 113 | `ZOD-031` | [runtime/src/memory-substrate/explicit-memory.ts:50](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/explicit-memory.ts#L50) | Unresolved argument of zod#z.array |
| 114 | `ZOD-031` | [runtime/src/memory-substrate/message-window.ts:86](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/message-window.ts#L86) | Unresolved argument of zod#z.array |
| 115 | `ZOD-031` | [runtime/src/memory-substrate/purge.ts:77](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/purge.ts#L77) | Unresolved argument of zod#z.array |
| 116 | `ZOD-031` | [runtime/src/memory-substrate/resource.ts:441](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/resource.ts#L441) | Unresolved argument of zod#z.array |
| 117 | `ZOD-031` | [runtime/src/memory-substrate/store.ts:223](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/store.ts#L223) | Unresolved argument of zod#z.array |
| 118 | `ZOD-031` | [runtime/src/memory-substrate/store.ts:347](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/store.ts#L347) | Unresolved argument of zod#z.array |
| 119 | `ZOD-031` | [runtime/src/memory-substrate/store.ts:443](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/store.ts#L443) | Unresolved argument of zod#z.array |
| 120 | `ZOD-031` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | Unresolved argument of zod#z.array |
| 121 | `ZOD-031` | [runtime/src/personal-agent/host.ts:3530](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3530) | Unresolved argument of zod#z.array |
| 122 | `ZOD-031` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | Unresolved argument of zod#z.array |
| 123 | `ZOD-031` | [runtime/src/personal-agent/host.ts:3574](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3574) | Unresolved argument of zod#z.array |
| 124 | `ZOD-056` | [runtime/src/connectors/composio/index.ts:304](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/composio/index.ts#L304) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 125 | `ZOD-056` | [runtime/src/connectors/github/client.ts:93](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/github/client.ts#L93) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 126 | `ZOD-056` | [runtime/src/connectors/github/client.ts:100](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/connectors/github/client.ts#L100) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 127 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:42](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L42) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 128 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:42](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L42) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 129 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:57](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L57) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 130 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:57](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L57) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 131 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:67](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L67) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 132 | `ZOD-056` | [runtime/src/executors/computer-worker.ts:67](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/executors/computer-worker.ts#L67) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 133 | `ZOD-056` | [runtime/src/memory-substrate/life-operations.ts:145](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/life-operations.ts#L145) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 134 | `ZOD-056` | [runtime/src/memory-substrate/markdown-repository.ts:60](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/markdown-repository.ts#L60) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 135 | `ZOD-056` | [runtime/src/memory-substrate/migration.ts:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/migration.ts#L35) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 136 | `ZOD-056` | [runtime/src/memory-substrate/migration.ts:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/migration.ts#L35) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 137 | `ZOD-056` | [runtime/src/memory-substrate/migration.ts:35](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/migration.ts#L35) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 138 | `ZOD-056` | [runtime/src/memory-substrate/purge.ts:77](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/purge.ts#L77) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 139 | `ZOD-056` | [runtime/src/memory-substrate/source-operations.ts:99](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L99) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 140 | `ZOD-056` | [runtime/src/memory-substrate/source-operations.ts:151](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/memory-substrate/source-operations.ts#L151) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 141 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 142 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 143 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 144 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:148](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L148) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 145 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:149](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L149) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 146 | `ZOD-056` | [runtime/src/personal-agent/computer-use/session.ts:149](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/computer-use/session.ts#L149) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 147 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3419](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3419) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 148 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3420](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3420) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 149 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3420](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3420) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 150 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3438](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3438) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 151 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3445](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3445) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 152 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3445](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3445) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 153 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3452](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3452) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 154 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3457](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3457) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 155 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3457](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3457) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 156 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3467](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3467) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 157 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3467](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3467) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 158 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3467](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3467) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 159 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3476](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3476) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 160 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3487](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3487) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 161 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3487](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3487) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 162 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3510](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3510) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 163 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3526](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3526) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 164 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3526](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3526) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 165 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3526](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3526) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 166 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3527](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3527) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 167 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3527](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3527) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 168 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3527](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3527) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 169 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3528](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3528) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 170 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3528](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3528) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 171 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3528](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3528) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 172 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3530](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3530) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 173 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 174 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3537](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3537) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 175 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3550](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3550) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 176 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3551](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3551) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 177 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3552](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3552) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 178 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3553](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3553) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 179 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3554](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3554) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 180 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3555](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3555) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 181 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3557](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3557) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 182 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3561](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3561) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 183 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3562](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3562) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 184 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3564](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3564) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 185 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3572](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3572) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 186 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3574](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3574) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 187 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3575](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3575) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 188 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3575](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3575) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 189 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3576](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3576) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 190 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3589](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3589) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 191 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3605](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3605) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 192 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3609](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3609) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 193 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3619](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3619) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 194 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3624](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3624) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 195 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3624](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3624) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 196 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3624](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3624) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 197 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3632](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3632) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 198 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3683](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3683) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 199 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3683](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3683) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 200 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3704](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3704) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 201 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3704](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3704) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 202 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3704](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3704) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 203 | `ZOD-056` | [runtime/src/personal-agent/host.ts:3704](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/host.ts#L3704) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 204 | `ZOD-056` | [runtime/src/personal-agent/understanding-products.ts:33](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/personal-agent/understanding-products.ts#L33) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 205 | `ZOD-056` | [runtime/src/realtime/sglang-native.ts:118](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/realtime/sglang-native.ts#L118) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 206 | `ZOD-056` | [runtime/src/realtime/sglang-native.ts:123](https://github.com/deepnovacore/NovaPersonalAgent/blob/1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7/runtime/src/realtime/sglang-native.ts#L123) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3 | 0 | 4,560 | 164 | 0 |
| `react` | 19.3.1 | 0 | 466 | 23 | 0 |
| `jose` | 6.2.10 | 0 | 36 | 17 | 7 |
| `react-dom` | 19.3.1 | 0 | 11 | 2 | 0 |
| `pg` | 8.11.3 | 0 | 1 | 0 | 0 |
| `playwright` | 1.63.0 | 0 | 1 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,075** | **206** | **7** |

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
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 95 | 2 | 0 |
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

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/deepnovacore/NovaPersonalAgent.git
cd NovaPersonalAgent
git checkout 1b2e795e505bd426d8fbc76b3bc13d5f01ceccd7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
