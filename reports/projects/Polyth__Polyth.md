# Polyth/Polyth

The scan reported no problems. 146 of the 3,669 checks stayed open.

| | |
|---|---|
| Project | [Polyth/Polyth](https://github.com/Polyth/Polyth) |
| Commit | [`4f36f03`](https://github.com/Polyth/Polyth/tree/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6,557 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,669 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,523 | The code follows the rule |
| Open | 146 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **3,669** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Polyth__Polyth.csv.gz](Polyth__Polyth.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 94 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 52 | It is added in a way that the source does not show completely. |
| **Total** | **146** | |

<details>
<summary>All 146 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [packages/agents/widgets/index.tsx:26](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/agents/widgets/index.tsx#L26) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [packages/agents/widgets/index.tsx:76](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/agents/widgets/index.tsx#L76) | A condition decides whether react#createElement runs |
| 3 | `REACT-001` | [packages/agents/widgets/index.tsx:92](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/agents/widgets/index.tsx#L92) | A condition decides whether react#createElement runs |
| 4 | `REACT-001` | [packages/agents/widgets/index.tsx:106](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/agents/widgets/index.tsx#L106) | A condition decides whether react#createElement runs |
| 5 | `REACT-001` | [packages/custom-action/widgets/ChatTarget.tsx:44](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/custom-action/widgets/ChatTarget.tsx#L44) | A condition decides whether react#createElement runs |
| 6 | `REACT-001` | [packages/custom-action/widgets/railLaunchers.tsx:55](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/custom-action/widgets/railLaunchers.tsx#L55) | A condition decides whether react#createElement runs |
| 7 | `REACT-001` | [packages/custom-action/widgets/railLaunchers.tsx:118](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/custom-action/widgets/railLaunchers.tsx#L118) | A condition decides whether react#createElement runs |
| 8 | `REACT-001` | [packages/custom-titles/widgets/index.tsx:67](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/custom-titles/widgets/index.tsx#L67) | A condition decides whether react#createElement runs |
| 9 | `REACT-001` | [packages/custom-titles/widgets/index.tsx:80](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/custom-titles/widgets/index.tsx#L80) | A condition decides whether react#createElement runs |
| 10 | `REACT-001` | [packages/device-debug/widgets/DeviceDiagnosticsPage.ts:49](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/device-debug/widgets/DeviceDiagnosticsPage.ts#L49) | A condition decides whether react#createElement runs |
| 11 | `REACT-001` | [packages/device-debug/widgets/DeviceDiagnosticsPage.ts:50](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/device-debug/widgets/DeviceDiagnosticsPage.ts#L50) | A condition decides whether react#createElement runs |
| 12 | `REACT-001` | [packages/device-debug/widgets/DeviceDiagnosticsPage.ts:51](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/device-debug/widgets/DeviceDiagnosticsPage.ts#L51) | A condition decides whether react#createElement runs |
| 13 | `REACT-001` | [packages/device-debug/widgets/DeviceDiagnosticsPage.ts:52](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/device-debug/widgets/DeviceDiagnosticsPage.ts#L52) | A condition decides whether react#createElement runs |
| 14 | `REACT-001` | [packages/device-debug/widgets/DeviceDiagnosticsPage.ts:53](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/device-debug/widgets/DeviceDiagnosticsPage.ts#L53) | A condition decides whether react#createElement runs |
| 15 | `REACT-001` | [packages/device-debug/widgets/DeviceDiagnosticsPage.ts:57](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/device-debug/widgets/DeviceDiagnosticsPage.ts#L57) | A condition decides whether react#createElement runs |
| 16 | `REACT-001` | [packages/git/widgets/index.tsx:124](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/index.tsx#L124) | A condition decides whether react#createElement runs |
| 17 | `REACT-001` | [packages/git/widgets/index.tsx:132](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/index.tsx#L132) | A condition decides whether react#createElement runs |
| 18 | `REACT-001` | [packages/git/widgets/index.tsx:145](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/index.tsx#L145) | A condition decides whether react#createElement runs |
| 19 | `REACT-001` | [packages/git/widgets/index.tsx:158](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/index.tsx#L158) | A condition decides whether react#createElement runs |
| 20 | `REACT-001` | [packages/git/widgets/index.tsx:173](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/index.tsx#L173) | A condition decides whether react#createElement runs |
| 21 | `REACT-001` | [packages/git/widgets/index.tsx:182](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/index.tsx#L182) | A condition decides whether react#createElement runs |
| 22 | `REACT-001` | [packages/github/widgets/index.tsx:109](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/github/widgets/index.tsx#L109) | A condition decides whether react#createElement runs |
| 23 | `REACT-001` | [packages/goals/widgets/index.tsx:89](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/goals/widgets/index.tsx#L89) | A condition decides whether react#createElement runs |
| 24 | `REACT-001` | [packages/monitoring/test/view.test.ts:79](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/monitoring/test/view.test.ts#L79) | A condition decides whether react#createElement runs |
| 25 | `REACT-001` | [packages/permissions/widgets/index.tsx:169](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/permissions/widgets/index.tsx#L169) | A condition decides whether react#createElement runs |
| 26 | `REACT-001` | [packages/permissions/widgets/index.tsx:180](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/permissions/widgets/index.tsx#L180) | A condition decides whether react#createElement runs |
| 27 | `REACT-001` | [packages/permissions/widgets/index.tsx:201](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/permissions/widgets/index.tsx#L201) | A condition decides whether react#createElement runs |
| 28 | `REACT-001` | [packages/permissions/widgets/index.tsx:203](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/permissions/widgets/index.tsx#L203) | A condition decides whether react#createElement runs |
| 29 | `REACT-001` | [packages/permissions/widgets/index.tsx:210](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/permissions/widgets/index.tsx#L210) | A condition decides whether react#createElement runs |
| 30 | `REACT-001` | [packages/permissions/widgets/index.tsx:267](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/permissions/widgets/index.tsx#L267) | A condition decides whether react#createElement runs |
| 31 | `REACT-001` | [packages/personal-coach/test/coachPageKit.ts:39](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/test/coachPageKit.ts#L39) | A condition decides whether react#createElement runs |
| 32 | `REACT-001` | [packages/personal-coach/widgets/main.tsx:287](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/main.tsx#L287) | A condition decides whether react#createElement runs |
| 33 | `REACT-001` | [packages/predictive-input/widgets/index.tsx:9](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/predictive-input/widgets/index.tsx#L9) | A condition decides whether react#createElement runs |
| 34 | `REACT-001` | [packages/recap/widgets/index.tsx:28](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/index.tsx#L28) | A condition decides whether react#createElement runs |
| 35 | `REACT-001` | [packages/recap/widgets/index.tsx:38](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/index.tsx#L38) | A condition decides whether react#createElement runs |
| 36 | `REACT-001` | [packages/recap/widgets/index.tsx:49](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/index.tsx#L49) | A condition decides whether react#createElement runs |
| 37 | `REACT-001` | [packages/recap/widgets/index.tsx:57](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/index.tsx#L57) | A condition decides whether react#createElement runs |
| 38 | `REACT-001` | [packages/recap/widgets/index.tsx:79](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/index.tsx#L79) | A condition decides whether react#createElement runs |
| 39 | `REACT-001` | [packages/session-folders/widgets/index.tsx:36](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-folders/widgets/index.tsx#L36) | A condition decides whether react#createElement runs |
| 40 | `REACT-001` | [packages/session-folders/widgets/index.tsx:45](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-folders/widgets/index.tsx#L45) | A condition decides whether react#createElement runs |
| 41 | `REACT-001` | [packages/session-folders/widgets/index.tsx:60](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-folders/widgets/index.tsx#L60) | A condition decides whether react#createElement runs |
| 42 | `REACT-001` | [packages/session-folders/widgets/index.tsx:73](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-folders/widgets/index.tsx#L73) | A condition decides whether react#createElement runs |
| 43 | `REACT-001` | [packages/session-markers/widgets/index.tsx:24](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-markers/widgets/index.tsx#L24) | A condition decides whether react#createElement runs |
| 44 | `REACT-001` | [packages/session-markers/widgets/index.tsx:32](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-markers/widgets/index.tsx#L32) | A condition decides whether react#createElement runs |
| 45 | `REACT-001` | [packages/session-markers/widgets/index.tsx:41](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-markers/widgets/index.tsx#L41) | A condition decides whether react#createElement runs |
| 46 | `REACT-001` | [packages/session-markers/widgets/index.tsx:49](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-markers/widgets/index.tsx#L49) | A condition decides whether react#createElement runs |
| 47 | `REACT-001` | [packages/standing-chat/widgets/Standing.tsx:526](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/Standing.tsx#L526) | Unresolved argument of react#createElement |
| 48 | `REACT-001` | [packages/standing-chat/widgets/Stream.tsx:63](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/Stream.tsx#L63) | Unresolved argument of react#createElement |
| 49 | `REACT-001` | [packages/team-tasks/widgets/index.tsx:39](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/team-tasks/widgets/index.tsx#L39) | A condition decides whether react#createElement runs |
| 50 | `REACT-001` | [packages/team-tasks/widgets/index.tsx:50](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/team-tasks/widgets/index.tsx#L50) | A condition decides whether react#createElement runs |
| 51 | `REACT-001` | [packages/team-tasks/widgets/index.tsx:58](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/team-tasks/widgets/index.tsx#L58) | A condition decides whether react#createElement runs |
| 52 | `REACT-001` | [packages/web-sdk/src/hostUi.ts:33](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/web-sdk/src/hostUi.ts#L33) | A condition decides whether react#createElement runs |
| 53 | `REACT-002` | [packages/git/widgets/IsolationCard.tsx:771](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/IsolationCard.tsx#L771) | A condition decides whether react#cloneElement runs |
| 54 | `REACT-002` | [packages/git/widgets/IsolationCard.tsx:849](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/IsolationCard.tsx#L849) | A condition decides whether react#cloneElement runs |
| 55 | `REACT-005` | [packages/dictation/widgets/voiceParts.tsx:42](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/dictation/widgets/voiceParts.tsx#L42) | Unresolved argument of react#useContext |
| 56 | `REACT-005` | [packages/voice-mode/widgets/VoiceModeSettings.tsx:52](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/voice-mode/widgets/VoiceModeSettings.tsx#L52) | Unresolved argument of react#useContext |
| 57 | `REACT-013` | [packages/agents/widgets/AgentFutureApproval.tsx:77](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/agents/widgets/AgentFutureApproval.tsx#L77) | Unresolved argument of react#useSyncExternalStore |
| 58 | `REACT-013` | [packages/agents/widgets/AgentNavSection.tsx:411](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/agents/widgets/AgentNavSection.tsx#L411) | Unresolved argument of react#useSyncExternalStore |
| 59 | `REACT-013` | [packages/agents/widgets/AgentSessionChip.tsx:39](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/agents/widgets/AgentSessionChip.tsx#L39) | Unresolved argument of react#useSyncExternalStore |
| 60 | `REACT-013` | [packages/agents/widgets/agentClock.ts:31](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/agents/widgets/agentClock.ts#L31) | Unresolved argument of react#useSyncExternalStore |
| 61 | `REACT-013` | [packages/btw/widgets/BtwCard.tsx:58](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/btw/widgets/BtwCard.tsx#L58) | Unresolved argument of react#useSyncExternalStore |
| 62 | `REACT-013` | [packages/chat-blocks/widgets/PageBlock.tsx:164](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/chat-blocks/widgets/PageBlock.tsx#L164) | Unresolved argument of react#useSyncExternalStore |
| 63 | `REACT-013` | [packages/code-hosting/widgets/context.tsx:44](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/code-hosting/widgets/context.tsx#L44) | Unresolved argument of react#useSyncExternalStore |
| 64 | `REACT-013` | [packages/conversation-tools/widgets/ConversationFind.tsx:121](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/conversation-tools/widgets/ConversationFind.tsx#L121) | Unresolved argument of react#useSyncExternalStore |
| 65 | `REACT-013` | [packages/conversation-tools/widgets/ConversationFind.tsx:124](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/conversation-tools/widgets/ConversationFind.tsx#L124) | Unresolved argument of react#useSyncExternalStore |
| 66 | `REACT-013` | [packages/creative-studio/widgets/ReturnToStudio.tsx:11](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/ReturnToStudio.tsx#L11) | Unresolved argument of react#useSyncExternalStore |
| 67 | `REACT-013` | [packages/creative-studio/widgets/ReturnToStudio.tsx:12](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/ReturnToStudio.tsx#L12) | Unresolved argument of react#useSyncExternalStore |
| 68 | `REACT-013` | [packages/creative-studio/widgets/StudioView.tsx:96](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/StudioView.tsx#L96) | Unresolved argument of react#useSyncExternalStore |
| 69 | `REACT-013` | [packages/creative-studio/widgets/StudioView.tsx:101](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/StudioView.tsx#L101) | Unresolved argument of react#useSyncExternalStore |
| 70 | `REACT-013` | [packages/creative-studio/widgets/StudioView.tsx:118](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/StudioView.tsx#L118) | Unresolved argument of react#useSyncExternalStore |
| 71 | `REACT-013` | [packages/creative-studio/widgets/StudioView.tsx:688](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/StudioView.tsx#L688) | Unresolved argument of react#useSyncExternalStore |
| 72 | `REACT-013` | [packages/creative-studio/widgets/clock.ts:34](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/clock.ts#L34) | Unresolved argument of react#useSyncExternalStore |
| 73 | `REACT-013` | [packages/custom-action/widgets/railLaunchers.tsx:31](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/custom-action/widgets/railLaunchers.tsx#L31) | Unresolved argument of react#useSyncExternalStore |
| 74 | `REACT-013` | [packages/custom-titles/widgets/CustomTitlesSettingsPage.tsx:99](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/custom-titles/widgets/CustomTitlesSettingsPage.tsx#L99) | Unresolved argument of react#useSyncExternalStore |
| 75 | `REACT-013` | [packages/device-debug/widgets/DeviceDiagnosticsPage.ts:25](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/device-debug/widgets/DeviceDiagnosticsPage.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 76 | `REACT-013` | [packages/git/widgets/gitStatusStore.ts:230](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/gitStatusStore.ts#L230) | Unresolved argument of react#useSyncExternalStore |
| 77 | `REACT-013` | [packages/github/widgets/GithubIntegration.tsx:12](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/github/widgets/GithubIntegration.tsx#L12) | Unresolved argument of react#useSyncExternalStore |
| 78 | `REACT-013` | [packages/harness-runtime/widgets/runtime.tsx:530](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/harness-runtime/widgets/runtime.tsx#L530) | Unresolved argument of react#useSyncExternalStore |
| 79 | `REACT-013` | [packages/judgment-judges/widgets/RequestVerdict.tsx:113](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/judgment-judges/widgets/RequestVerdict.tsx#L113) | Unresolved argument of react#useSyncExternalStore |
| 80 | `REACT-013` | [packages/judgment-judges/widgets/index.tsx:14](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/judgment-judges/widgets/index.tsx#L14) | Unresolved argument of react#useSyncExternalStore |
| 81 | `REACT-013` | [packages/judgment/widgets/index.tsx:18](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/judgment/widgets/index.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 82 | `REACT-013` | [packages/monitoring/widgets/MonitoringView.tsx:273](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/monitoring/widgets/MonitoringView.tsx#L273) | Unresolved argument of react#useSyncExternalStore |
| 83 | `REACT-013` | [packages/personal-coach/widgets/CoachLinks.tsx:57](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/CoachLinks.tsx#L57) | Unresolved argument of react#useSyncExternalStore |
| 84 | `REACT-013` | [packages/personal-coach/widgets/CoachPage.tsx:107](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/CoachPage.tsx#L107) | Unresolved argument of react#useSyncExternalStore |
| 85 | `REACT-013` | [packages/personal-coach/widgets/ProjectGate.tsx:33](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/ProjectGate.tsx#L33) | Unresolved argument of react#useSyncExternalStore |
| 86 | `REACT-013` | [packages/personal-coach/widgets/beginning.tsx:44](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/beginning.tsx#L44) | Unresolved argument of react#useSyncExternalStore |
| 87 | `REACT-013` | [packages/personal-coach/widgets/store.ts:7](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/store.ts#L7) | Unresolved argument of react#useSyncExternalStore |
| 88 | `REACT-013` | [packages/personal-coach/widgets/stream/records.tsx:24](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/stream/records.tsx#L24) | Unresolved argument of react#useSyncExternalStore |
| 89 | `REACT-013` | [packages/personal-coach/widgets/stream/special.tsx:57](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/stream/special.tsx#L57) | Unresolved argument of react#useSyncExternalStore |
| 90 | `REACT-013` | [packages/plans/widgets/ItemParts.tsx:80](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/plans/widgets/ItemParts.tsx#L80) | Unresolved argument of react#useSyncExternalStore |
| 91 | `REACT-013` | [packages/plans/widgets/PlansLayer.tsx:27](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/plans/widgets/PlansLayer.tsx#L27) | Unresolved argument of react#useSyncExternalStore |
| 92 | `REACT-013` | [packages/plans/widgets/PlansLayer.tsx:28](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/plans/widgets/PlansLayer.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 93 | `REACT-013` | [packages/plans/widgets/PlansLayer.tsx:231](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/plans/widgets/PlansLayer.tsx#L231) | Unresolved argument of react#useSyncExternalStore |
| 94 | `REACT-013` | [packages/playground/widgets/PlaygroundView.tsx:28](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/playground/widgets/PlaygroundView.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 95 | `REACT-013` | [packages/recap/widgets/CalloutStrip.tsx:99](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/CalloutStrip.tsx#L99) | Unresolved argument of react#useSyncExternalStore |
| 96 | `REACT-013` | [packages/recap/widgets/NextPromptSource.tsx:51](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/NextPromptSource.tsx#L51) | Unresolved argument of react#useSyncExternalStore |
| 97 | `REACT-013` | [packages/recap/widgets/NextPromptSource.tsx:75](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/NextPromptSource.tsx#L75) | Unresolved argument of react#useSyncExternalStore |
| 98 | `REACT-013` | [packages/recap/widgets/PromptAssist.tsx:27](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/PromptAssist.tsx#L27) | Unresolved argument of react#useSyncExternalStore |
| 99 | `REACT-013` | [packages/recap/widgets/RecapStrip.tsx:40](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/recap/widgets/RecapStrip.tsx#L40) | Unresolved argument of react#useSyncExternalStore |
| 100 | `REACT-013` | [packages/session-folders/widgets/FolderDialogs.tsx:262](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-folders/widgets/FolderDialogs.tsx#L262) | Unresolved argument of react#useSyncExternalStore |
| 101 | `REACT-013` | [packages/session-folders/widgets/RowActions.tsx:102](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-folders/widgets/RowActions.tsx#L102) | Unresolved argument of react#useSyncExternalStore |
| 102 | `REACT-013` | [packages/session-folders/widgets/RowActions.tsx:162](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/session-folders/widgets/RowActions.tsx#L162) | Unresolved argument of react#useSyncExternalStore |
| 103 | `REACT-013` | [packages/standing-chat/widgets/Standing.tsx:76](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/Standing.tsx#L76) | Unresolved argument of react#useSyncExternalStore |
| 104 | `REACT-013` | [packages/standing-chat/widgets/clock.ts:30](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/clock.ts#L30) | Unresolved argument of react#useSyncExternalStore |
| 105 | `REACT-013` | [packages/standing-chat/widgets/context.ts:34](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/context.ts#L34) | Unresolved argument of react#useSyncExternalStore |
| 106 | `REACT-013` | [packages/standing-chat/widgets/talk.ts:57](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/talk.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 107 | `REACT-013` | [packages/standing-chat/widgets/words.tsx:27](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/words.tsx#L27) | Unresolved argument of react#useSyncExternalStore |
| 108 | `REACT-013` | [packages/standing-chat/widgets/words.tsx:51](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/words.tsx#L51) | Unresolved argument of react#useSyncExternalStore |
| 109 | `REACT-013` | [packages/task-trackers/widgets/page.tsx:85](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/task-trackers/widgets/page.tsx#L85) | Unresolved argument of react#useSyncExternalStore |
| 110 | `REACT-013` | [packages/task-trackers/widgets/work.tsx:35](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/task-trackers/widgets/work.tsx#L35) | Unresolved argument of react#useSyncExternalStore |
| 111 | `REACT-013` | [packages/task-trackers/widgets/work.tsx:192](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/task-trackers/widgets/work.tsx#L192) | Unresolved argument of react#useSyncExternalStore |
| 112 | `REACT-013` | [packages/task-trackers/widgets/work.tsx:349](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/task-trackers/widgets/work.tsx#L349) | Unresolved argument of react#useSyncExternalStore |
| 113 | `REACT-013` | [packages/team-tasks/widgets/TaskBlock.tsx:74](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/team-tasks/widgets/TaskBlock.tsx#L74) | Unresolved argument of react#useSyncExternalStore |
| 114 | `REACT-013` | [packages/team-tasks/widgets/TaskMarks.tsx:31](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/team-tasks/widgets/TaskMarks.tsx#L31) | Unresolved argument of react#useSyncExternalStore |
| 115 | `REACT-013` | [packages/terminal/widgets/tools.tsx:11](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/terminal/widgets/tools.tsx#L11) | Unresolved argument of react#useSyncExternalStore |
| 116 | `REACT-013` | [packages/terminal/widgets/tools.tsx:12](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/terminal/widgets/tools.tsx#L12) | Unresolved argument of react#useSyncExternalStore |
| 117 | `REACT-013` | [packages/todos/widgets/SessionProgress.tsx:17](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/todos/widgets/SessionProgress.tsx#L17) | Unresolved argument of react#useSyncExternalStore |
| 118 | `REACT-013` | [packages/todos/widgets/StatusbarSegments.tsx:23](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/todos/widgets/StatusbarSegments.tsx#L23) | Unresolved argument of react#useSyncExternalStore |
| 119 | `REACT-013` | [packages/visual-review/widgets/modeState.ts:47](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/visual-review/widgets/modeState.ts#L47) | Unresolved argument of react#useSyncExternalStore |
| 120 | `REACT-013` | [packages/voice-mode/widgets/VoiceModeLayer.tsx:113](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/voice-mode/widgets/VoiceModeLayer.tsx#L113) | Unresolved argument of react#useSyncExternalStore |
| 121 | `REACT-013` | [packages/voice-mode/widgets/VoiceModeSettings.tsx:309](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/voice-mode/widgets/VoiceModeSettings.tsx#L309) | Unresolved argument of react#useSyncExternalStore |
| 122 | `REACT-013` | [packages/web-sdk/src/pendingStack.ts:679](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/web-sdk/src/pendingStack.ts#L679) | Unresolved argument of react#useSyncExternalStore |
| 123 | `REACT-014` | [packages/code-hosting/widgets/context.tsx:44](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/code-hosting/widgets/context.tsx#L44) | Unresolved argument of react#useSyncExternalStore |
| 124 | `REACT-014` | [packages/conversation-tools/widgets/ConversationFind.tsx:121](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/conversation-tools/widgets/ConversationFind.tsx#L121) | Unresolved argument of react#useSyncExternalStore |
| 125 | `REACT-014` | [packages/creative-studio/widgets/StudioView.tsx:96](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/StudioView.tsx#L96) | Unresolved argument of react#useSyncExternalStore |
| 126 | `REACT-014` | [packages/creative-studio/widgets/clock.ts:34](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/creative-studio/widgets/clock.ts#L34) | Unresolved argument of react#useSyncExternalStore |
| 127 | `REACT-014` | [packages/device-debug/widgets/DeviceDiagnosticsPage.ts:25](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/device-debug/widgets/DeviceDiagnosticsPage.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 128 | `REACT-014` | [packages/git/widgets/gitStatusStore.ts:230](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/gitStatusStore.ts#L230) | Unresolved argument of react#useSyncExternalStore |
| 129 | `REACT-014` | [packages/git/widgets/sourceControlChangeCount.ts:28](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/git/widgets/sourceControlChangeCount.ts#L28) | Unresolved argument of react#useSyncExternalStore |
| 130 | `REACT-014` | [packages/github/widgets/GithubIntegration.tsx:12](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/github/widgets/GithubIntegration.tsx#L12) | Unresolved argument of react#useSyncExternalStore |
| 131 | `REACT-014` | [packages/monitoring/widgets/MonitoringView.tsx:273](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/monitoring/widgets/MonitoringView.tsx#L273) | Unresolved argument of react#useSyncExternalStore |
| 132 | `REACT-014` | [packages/personal-coach/widgets/CoachPage.tsx:107](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/CoachPage.tsx#L107) | Unresolved argument of react#useSyncExternalStore |
| 133 | `REACT-014` | [packages/personal-coach/widgets/beginning.tsx:44](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/beginning.tsx#L44) | Unresolved argument of react#useSyncExternalStore |
| 134 | `REACT-014` | [packages/personal-coach/widgets/store.ts:7](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/store.ts#L7) | Unresolved argument of react#useSyncExternalStore |
| 135 | `REACT-014` | [packages/personal-coach/widgets/stream/records.tsx:24](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/stream/records.tsx#L24) | Unresolved argument of react#useSyncExternalStore |
| 136 | `REACT-014` | [packages/personal-coach/widgets/stream/special.tsx:57](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/personal-coach/widgets/stream/special.tsx#L57) | Unresolved argument of react#useSyncExternalStore |
| 137 | `REACT-014` | [packages/playground/widgets/PlaygroundView.tsx:28](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/playground/widgets/PlaygroundView.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 138 | `REACT-014` | [packages/standing-chat/widgets/Standing.tsx:76](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/Standing.tsx#L76) | Unresolved argument of react#useSyncExternalStore |
| 139 | `REACT-014` | [packages/standing-chat/widgets/context.ts:34](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/context.ts#L34) | Unresolved argument of react#useSyncExternalStore |
| 140 | `REACT-014` | [packages/standing-chat/widgets/talk.ts:57](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/standing-chat/widgets/talk.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 141 | `REACT-014` | [packages/todos/widgets/SessionProgress.tsx:17](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/todos/widgets/SessionProgress.tsx#L17) | Unresolved argument of react#useSyncExternalStore |
| 142 | `REACT-014` | [packages/todos/widgets/StatusbarSegments.tsx:23](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/todos/widgets/StatusbarSegments.tsx#L23) | Unresolved argument of react#useSyncExternalStore |
| 143 | `REACT-014` | [packages/visual-review/widgets/modeState.ts:47](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/visual-review/widgets/modeState.ts#L47) | Unresolved argument of react#useSyncExternalStore |
| 144 | `REACT-014` | [packages/voice-mode/widgets/VoiceModeLayer.tsx:113](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/voice-mode/widgets/VoiceModeLayer.tsx#L113) | Unresolved argument of react#useSyncExternalStore |
| 145 | `REACT-014` | [packages/voice-mode/widgets/VoiceModeSettings.tsx:309](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/voice-mode/widgets/VoiceModeSettings.tsx#L309) | Unresolved argument of react#useSyncExternalStore |
| 146 | `REACT-014` | [packages/web-sdk/src/pendingStack.ts:679](https://github.com/Polyth/Polyth/blob/4f36f03ac0707bb47015f2d7445dd7a5f02f6b66/packages/web-sdk/src/pendingStack.ts#L679) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 3,523 | 146 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3,523** | **146** | **0** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 218 | 52 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 8 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 27 | 2 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 107 | 66 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 149 | 24 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 985 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 372 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1,648 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@capacitor-community/safe-area`, `@capacitor/android`, `@capacitor/app`, `@capacitor/browser`, `@capacitor/cli`, `@capacitor/clipboard`, `@capacitor/core`, `@capacitor/filesystem`, `@capacitor/haptics`, `@capacitor/ios`, `@capacitor/keyboard`, `@capacitor/local-notifications`, `@capacitor/preferences`, `@capacitor/share`, `@capacitor/splash-screen`, `@capawesome/capacitor-file-picker`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-yaml`, `@codemirror/language`, `@codemirror/lint`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@jitl/quickjs-wasmfile-release-sync`, `@lezer/highlight`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `@typesafe-ai/sdk`, `cron-parser`, `electron`, `electron-builder`, `electron-updater`, `esbuild`, `happy-dom`, `katex`, `mermaid`, `node-pty`, `playwright-core`, `quickjs-emscripten-core`, `sharp`, `tar8`, `three`, `typescript`, `ws`, `yauzl`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Polyth/Polyth.git
cd Polyth
git checkout 4f36f03ac0707bb47015f2d7445dd7a5f02f6b66
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
