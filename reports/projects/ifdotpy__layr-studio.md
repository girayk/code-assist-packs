# ifdotpy/layr-studio

The scan reported no problems. 61 of the 2,797 checks stayed open.

| | |
|---|---|
| Project | [ifdotpy/layr-studio](https://github.com/ifdotpy/layr-studio) |
| Commit | [`72b376e`](https://github.com/ifdotpy/layr-studio/tree/72b376e0a7a8b2403f3f38f1ac57c1667bff905b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,736 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,797 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,731 | The code follows the rule |
| Open | 61 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **2,797** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ifdotpy__layr-studio.csv.gz](ifdotpy__layr-studio.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 42 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **61** | |

<details>
<summary>All 61 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-FETCH-005` | [workspaces/client/apps/web/src/api.ts:581](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/api.ts#L581) | Cannot verify openapi-fetch#default fetch |
| 2 | `PLAYWRIGHT-007` | [workspaces/client/apps/web/scripts/layout-shift-matrix.ts:253](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/scripts/layout-shift-matrix.ts#L253) | Cannot verify playwright#chromium.launch devtools |
| 3 | `PLAYWRIGHT-007` | [workspaces/client/apps/web/tests/performance/sidebar-pilot-benchmark.ts:285](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/sidebar-pilot-benchmark.ts#L285) | A condition decides whether playwright#chromium.launch runs |
| 4 | `REACT-001` | [workspaces/client/apps/web/src/app/projects/ProjectDialogs.test.ts:78](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/app/projects/ProjectDialogs.test.ts#L78) | A condition decides whether react#createElement runs |
| 5 | `REACT-001` | [workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx:229](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx#L229) | A condition decides whether react#default.createElement runs |
| 6 | `REACT-001` | [workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx:232](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx#L232) | A condition decides whether react#default.createElement runs |
| 7 | `REACT-001` | [workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx:258](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx#L258) | A condition decides whether react#default.createElement runs |
| 8 | `REACT-001` | [workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx:270](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx#L270) | A condition decides whether react#default.createElement runs |
| 9 | `REACT-001` | [workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx:273](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx#L273) | A condition decides whether react#default.createElement runs |
| 10 | `REACT-001` | [workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx:293](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/ProjectDelete.browser.fixture.tsx#L293) | A condition decides whether react#default.createElement runs |
| 11 | `REACT-001` | [workspaces/client/apps/web/src/components/TerminalDock.actions.test.ts:25](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/TerminalDock.actions.test.ts#L25) | A condition decides whether react#createElement runs |
| 12 | `REACT-001` | [workspaces/client/apps/web/src/components/actionReads.render.test.ts:93](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/actionReads.render.test.ts#L93) | A condition decides whether react#createElement runs |
| 13 | `REACT-001` | [workspaces/client/apps/web/src/components/actionReads.render.test.ts:94](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/actionReads.render.test.ts#L94) | A condition decides whether react#createElement runs |
| 14 | `REACT-001` | [workspaces/client/apps/web/src/components/actionReads.render.test.ts:133](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/actionReads.render.test.ts#L133) | A condition decides whether react#createElement runs |
| 15 | `REACT-001` | [workspaces/client/apps/web/src/components/conversation/transcript/TurnHistory.questions.test.ts:116](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/conversation/transcript/TurnHistory.questions.test.ts#L116) | A condition decides whether react#createElement runs |
| 16 | `REACT-001` | [workspaces/client/apps/web/src/components/conversation/transcript/TurnHistory.questions.test.ts:119](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/conversation/transcript/TurnHistory.questions.test.ts#L119) | A condition decides whether react#createElement runs |
| 17 | `REACT-001` | [workspaces/client/apps/web/src/components/conversation/transcript/TurnHistory.questions.test.ts:126](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/conversation/transcript/TurnHistory.questions.test.ts#L126) | A condition decides whether react#createElement runs |
| 18 | `REACT-001` | [workspaces/client/apps/web/src/components/detailReads.noRefetch.test.ts:212](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/detailReads.noRefetch.test.ts#L212) | A condition decides whether react#createElement runs |
| 19 | `REACT-001` | [workspaces/client/apps/web/src/components/shell/messages/PeerTeams.mutations.test.ts:86](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/shell/messages/PeerTeams.mutations.test.ts#L86) | A condition decides whether react#createElement runs |
| 20 | `REACT-001` | [workspaces/client/apps/web/src/components/useChatReadState.render.test.ts:114](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/useChatReadState.render.test.ts#L114) | Unresolved argument of react#createElement |
| 21 | `REACT-001` | [workspaces/client/apps/web/tests/errors/claude-repair-ui.fixture.tsx:65](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/errors/claude-repair-ui.fixture.tsx#L65) | A condition decides whether react#default.createElement runs |
| 22 | `REACT-001` | [workspaces/client/apps/web/tests/errors/claude-repair-ui.fixture.tsx:66](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/errors/claude-repair-ui.fixture.tsx#L66) | A condition decides whether react#default.createElement runs |
| 23 | `REACT-001` | [workspaces/client/apps/web/tests/errors/structured-operational-errors-ui.fixture.tsx:65](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/errors/structured-operational-errors-ui.fixture.tsx#L65) | A condition decides whether react#default.createElement runs |
| 24 | `REACT-002` | [workspaces/client/apps/web/src/components/ComposerAutocomplete.tsx:129](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/ComposerAutocomplete.tsx#L129) | Unresolved argument of react#cloneElement |
| 25 | `REACT-013` | [workspaces/client/apps/web/src/components/Conversation.tsx:181](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/Conversation.tsx#L181) | Unresolved argument of react#useSyncExternalStore |
| 26 | `REACT-013` | [workspaces/client/apps/web/src/components/conversation/ConversationMenuTools.tsx:29](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/conversation/ConversationMenuTools.tsx#L29) | Unresolved argument of react#useSyncExternalStore |
| 27 | `REACT-013` | [workspaces/client/apps/web/src/components/useConversationScroll.ts:26](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/useConversationScroll.ts#L26) | Unresolved argument of react#useSyncExternalStore |
| 28 | `REACT-013` | [workspaces/client/apps/web/src/usePendingCommands.ts:8](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/usePendingCommands.ts#L8) | Unresolved argument of react#useSyncExternalStore |
| 29 | `REACT-014` | [workspaces/client/apps/web/src/components/Conversation.tsx:181](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/Conversation.tsx#L181) | Unresolved argument of react#useSyncExternalStore |
| 30 | `REACT-014` | [workspaces/client/apps/web/src/components/conversation/ConversationMenuTools.tsx:29](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/conversation/ConversationMenuTools.tsx#L29) | Unresolved argument of react#useSyncExternalStore |
| 31 | `REACT-014` | [workspaces/client/apps/web/src/components/models/ModelWhitelistSettings.tsx:39](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/models/ModelWhitelistSettings.tsx#L39) | Unresolved argument of react#useSyncExternalStore |
| 32 | `REACT-014` | [workspaces/client/apps/web/src/components/models/modelChoices.ts:51](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/models/modelChoices.ts#L51) | Unresolved argument of react#useSyncExternalStore |
| 33 | `REACT-014` | [workspaces/client/apps/web/src/components/useConversationScroll.ts:26](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/useConversationScroll.ts#L26) | Unresolved argument of react#useSyncExternalStore |
| 34 | `REACT-014` | [workspaces/client/apps/web/src/usePendingCommands.ts:8](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/usePendingCommands.ts#L8) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-022` | [workspaces/client/apps/web/src/app/settings/useAppPreferences.ts:41](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/app/settings/useAppPreferences.ts#L41) | Unresolved argument of react#useEffectEvent |
| 36 | `REACT-DOM-001` | [workspaces/client/apps/web/src/mount.tsx:67](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/mount.tsx#L67) | A condition decides whether react-dom/client#createRoot runs |
| 37 | `REACT-DOM-001` | [workspaces/client/apps/web/tests/drafts/unsent-buffer.fixture.tsx:99](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/drafts/unsent-buffer.fixture.tsx#L99) | A condition decides whether react-dom/client#createRoot runs |
| 38 | `REACT-DOM-001` | [workspaces/client/apps/web/tests/models/model-catalog-pending-browser.fixture.tsx:59](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/models/model-catalog-pending-browser.fixture.tsx#L59) | Unresolved argument of react-dom/client#createRoot |
| 39 | `REACT-DOM-003` | [workspaces/client/apps/web/src/components/ClaudeSettings.tsx:340](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/ClaudeSettings.tsx#L340) | A condition decides whether react-dom#createPortal runs |
| 40 | `REACT-DOM-003` | [workspaces/client/apps/web/src/components/Conversation.tsx:1966](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/Conversation.tsx#L1966) | A condition decides whether react-dom#createPortal runs |
| 41 | `REACT-DOM-003` | [workspaces/client/apps/web/src/components/SidebarWarnings.tsx:26](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/SidebarWarnings.tsx#L26) | A condition decides whether react-dom#createPortal runs |
| 42 | `REACT-DOM-003` | [workspaces/client/apps/web/src/components/agents/ExecutionSettings.tsx:1799](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/agents/ExecutionSettings.tsx#L1799) | A condition decides whether react-dom#createPortal runs |
| 43 | `REACT-DOM-003` | [workspaces/client/apps/web/src/components/agents/ExecutionSettings.tsx:1800](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/agents/ExecutionSettings.tsx#L1800) | A condition decides whether react-dom#createPortal runs |
| 44 | `REACT-DOM-003` | [workspaces/client/apps/web/src/components/edge-rail/EdgeRail.tsx:176](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/edge-rail/EdgeRail.tsx#L176) | A condition decides whether react-dom#createPortal runs |
| 45 | `REACT-DOM-003` | [workspaces/client/apps/web/src/components/shell/WorkspacePanelHost.tsx:161](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/shell/WorkspacePanelHost.tsx#L161) | A condition decides whether react-dom#createPortal runs |
| 46 | `REACT-DOM-003` | [workspaces/client/apps/web/src/components/shell/WorkspacePanelHost.tsx:277](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/components/shell/WorkspacePanelHost.tsx#L277) | Unresolved argument of react-dom#createPortal |
| 47 | `REACT-DOM-003` | [workspaces/client/apps/web/src/hooks/BottomInsetBand.tsx:148](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/src/hooks/BottomInsetBand.tsx#L148) | A condition decides whether react-dom#createPortal runs |
| 48 | `REACT-DOM-003` | [workspaces/client/apps/web/tests/performance/history-window.fixture.tsx:85](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/history-window.fixture.tsx#L85) | A condition decides whether react-dom#createPortal runs |
| 49 | `REACT-DOM-003` | [workspaces/client/apps/web/tests/scrollbars-ui.fixture.tsx:31](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/scrollbars-ui.fixture.tsx#L31) | Unresolved argument of react-dom#createPortal |
| 50 | `VITE-001` | [workspaces/client/apps/web/tests/performance/build-interaction-variants.ts:87](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/build-interaction-variants.ts#L87) | Unresolved argument of vite#mergeConfig |
| 51 | `ZOD-027` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:147](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L147) | A condition decides whether zod#z.object runs |
| 52 | `ZOD-027` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:150](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L150) | A condition decides whether zod#z.object runs |
| 53 | `ZOD-027` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:155](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L155) | A condition decides whether zod#z.object runs |
| 54 | `ZOD-027` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:157](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L157) | A condition decides whether zod#z.object runs |
| 55 | `ZOD-031` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:149](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L149) | A condition decides whether zod#z.array runs |
| 56 | `ZOD-056` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:151](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L151) | A condition decides whether zod#z.string runs |
| 57 | `ZOD-056` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:152](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L152) | A condition decides whether zod#z.number runs |
| 58 | `ZOD-056` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:153](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L153) | A condition decides whether zod#z.number runs |
| 59 | `ZOD-056` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:154](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L154) | A condition decides whether zod#z.number runs |
| 60 | `ZOD-056` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:157](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L157) | A condition decides whether zod#z.string runs |
| 61 | `ZOD-056` | [workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts:158](https://github.com/ifdotpy/layr-studio/blob/72b376e0a7a8b2403f3f38f1ac57c1667bff905b/workspaces/client/apps/web/tests/performance/ui-responsiveness-browser.spec.ts#L158) | A condition decides whether zod#z.number runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 1,485 | 32 | 0 |
| `vitest` | 5.0.5 | 0 | 950 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 156 | 14 | 0 |
| `zod` | 4.6.7 | 0 | 109 | 11 | 0 |
| `playwright` | 1.64.1 | 0 | 24 | 2 | 3 |
| `openapi-fetch` | 0.17.0 | 0 | 4 | 1 | 2 |
| `vite` | 8.3.5 | 0 | 3 | 1 | 0 |
| **Total** | | **0** | **2,731** | **61** | **5** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 2 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-011`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L422-L432) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-003`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L839-L840) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-004`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L843-L845) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 1 | 0 | 2 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 4 | 2 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 6 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 12 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 746 | 20 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 15 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 8 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 4 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 6 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 251 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 77 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 371 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 156 | 3 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 11 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 0 | 0 |
| [`VITE-003`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 167 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 226 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 90 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 380 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 87 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 6 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 7 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 19 | 4 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 60 | 6 | 0 |

</details>

## Not covered

- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@ast-grep/cli`, `@img/sharp-darwin-arm64`, `@img/sharp-libvips-darwin-arm64`, `@img/sharp-libvips-linux-arm64`, `@img/sharp-libvips-linux-x64`, `@img/sharp-linux-arm64`, `@img/sharp-linux-x64`, `@mantine/core`, `@mantine/hooks`, `@modelcontextprotocol/sdk`, `@playwright/test`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@stryker-mutator/core`, `@stryker-mutator/vitest-runner`, `@tauri-apps/cli`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser-playwright`, `@xterm/addon-fit`, `@xterm/xterm`, `dompurify`, `electron`, `esbuild`, `happy-dom`, `lucide-react`, `marked`, `mermaid`, `mobx`, `mobx-react-lite`, `openapi-typescript`, `openapi-typescript-helpers`, `oxfmt`, `oxlint`, `playwright-core`, `sharp`, `storybook`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ifdotpy/layr-studio.git
cd layr-studio
git checkout 72b376e0a7a8b2403f3f38f1ac57c1667bff905b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
