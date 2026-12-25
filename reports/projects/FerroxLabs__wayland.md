# FerroxLabs/wayland

The scan reported 1 warning. The review could not say for certain whether it is right.

| | |
|---|---|
| Project | [FerroxLabs/wayland](https://github.com/FerroxLabs/wayland), "The local-first desktop AI agent that drives every AI CLI on your machine - Claude Code, Codex, Gemini and more, on your keys." |
| Commit | [`f0c3958`](https://github.com/FerroxLabs/wayland/tree/f0c3958574e73cfccbcf4794dbbdd5c421591f74) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4,192 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 24,033 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 12,933 | The code follows the rule |
| Open | 52 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11,047 | The rule does not concern this place or the installed version |
| **Total** | **24,033** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FerroxLabs__wayland.csv.gz](FerroxLabs__wayland.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `JWT-017`, 1 place

| | |
|---|---|
| Rule | `JWT-017` ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189)) |
| Severity | Warning |
| Library | `jsonwebtoken` 9.0.3 |
| Review | Unclear |

**Problem.** jsonwebtoken#default.verify requires ignoreExpiration and ignoreNotBefore.

**Fix.** Remove ignoreExpiration/ignoreNotBefore and use a small numeric clockTolerance instead; keep the flags behind an explicit, documented test-only path if they are unavoidable.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 26 | It is added in a way that the source does not show completely. |
| **Total** | **52** | |

<details>
<summary>All 52 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [src/process/webserver/setup.ts:263](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/setup.ts#L263) | Cannot verify cors#default origin |
| 2 | `CORS-003` | [src/process/webserver/setup.ts:263](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/setup.ts#L263) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 3 | `EXPRESS-001` | [src/process/webserver/routes/staticRoutes.ts:172](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/routes/staticRoutes.ts#L172) | A condition decides whether express#default.static runs |
| 4 | `EXPRESS-007` | [src/process/webserver/directoryApi.ts:354](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/directoryApi.ts#L354) | Unresolved argument of express#Router |
| 5 | `EXPRESS-015` | [tests/unit/webserver/constitutionRoutes.integration.test.ts:151](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/webserver/constitutionRoutes.integration.test.ts#L151) | Unresolved argument of express#default |
| 6 | `EXPRESS-019` | [src/process/webserver/routes/staticRoutes.ts:172](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/routes/staticRoutes.ts#L172) | A condition decides whether express#default.static runs |
| 7 | `EXPRESS-022` | [src/process/webserver/directoryApi.ts:185](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/directoryApi.ts#L185) | Unresolved argument of express#Router |
| 8 | `EXPRESS-022` | [src/process/webserver/directoryApi.ts:303](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/directoryApi.ts#L303) | Unresolved argument of express#Router |
| 9 | `EXPRESS-022` | [src/process/webserver/directoryApi.ts:364](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/directoryApi.ts#L364) | Unresolved argument of express#Router |
| 10 | `JOSE-007` | [src/process/channels/webhook/verifiers/ms-teams.ts:79](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/channels/webhook/verifiers/ms-teams.ts#L79) | A condition decides whether jose#createRemoteJWKSet runs |
| 11 | `JOSE-009` | [src/process/channels/webhook/verifiers/ms-teams.ts:79](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/channels/webhook/verifiers/ms-teams.ts#L79) | A condition decides whether jose#createRemoteJWKSet runs |
| 12 | `JWT-002` | [src/process/webserver/auth/service/AuthService.ts:424](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/auth/service/AuthService.ts#L424) | Unresolved argument of jsonwebtoken#default.sign |
| 13 | `JWT-003` | [src/process/webserver/auth/service/AuthService.ts:493](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/auth/service/AuthService.ts#L493) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-003` | [src/process/webserver/auth/service/AuthService.ts:530](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/auth/service/AuthService.ts#L530) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-003` | [src/process/webserver/auth/service/AuthService.ts:575](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/auth/service/AuthService.ts#L575) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-004` | [src/process/webserver/auth/service/AuthService.ts:493](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/auth/service/AuthService.ts#L493) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-004` | [src/process/webserver/auth/service/AuthService.ts:530](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/auth/service/AuthService.ts#L530) | Unresolved argument of jsonwebtoken#default.verify |
| 18 | `JWT-004` | [src/process/webserver/auth/service/AuthService.ts:575](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/auth/service/AuthService.ts#L575) | Unresolved argument of jsonwebtoken#default.verify |
| 19 | `MULTER-004` | [src/process/webserver/routes/apiRoutes.ts:51](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/routes/apiRoutes.ts#L51) | Cannot verify multer#default limits.fileSize |
| 20 | `MULTER-004` | [src/process/webserver/routes/apiRoutes.ts:63](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/routes/apiRoutes.ts#L63) | Cannot verify multer#default limits.fileSize |
| 21 | `MULTER-004` | [src/process/webserver/routes/storageRoutes.ts:26](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/process/webserver/routes/storageRoutes.ts#L26) | Cannot verify multer#default limits.fileSize |
| 22 | `REACT-001` | [src/renderer/pages/conversation/components/ConversationTitleMinimap/minimapUtils.ts:132](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/pages/conversation/components/ConversationTitleMinimap/minimapUtils.ts#L132) | A condition decides whether react#default.createElement runs |
| 23 | `REACT-001` | [src/renderer/pages/conversation/components/ConversationTitleMinimap/minimapUtils.ts:133](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/pages/conversation/components/ConversationTitleMinimap/minimapUtils.ts#L133) | A condition decides whether react#default.createElement runs |
| 24 | `REACT-001` | [tests/unit/renderer/guidInputCard.dom.test.tsx:83](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/renderer/guidInputCard.dom.test.tsx#L83) | Unresolved argument of react#default.createElement |
| 25 | `REACT-001` | [tests/unit/renderer/team-renderer.dom.test.tsx:82](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/renderer/team-renderer.dom.test.tsx#L82) | A condition decides whether react#default.createElement runs |
| 26 | `REACT-001` | [tests/unit/renderer/updateModalDeferred.dom.test.tsx:93](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/renderer/updateModalDeferred.dom.test.tsx#L93) | A condition decides whether react#default.createElement runs |
| 27 | `REACT-001` | [tests/unit/renderer/updateModalOpenRefusal.dom.test.tsx:115](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/renderer/updateModalOpenRefusal.dom.test.tsx#L115) | A condition decides whether react#default.createElement runs |
| 28 | `REACT-001` | [tests/unit/renderer/voiceModeSeparation.dom.test.tsx:408](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/renderer/voiceModeSeparation.dom.test.tsx#L408) | A condition decides whether react#default.createElement runs |
| 29 | `REACT-001` | [tests/unit/sendboxAtFileMenu.dom.test.tsx:213](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/sendboxAtFileMenu.dom.test.tsx#L213) | A condition decides whether react#default.createElement runs |
| 30 | `REACT-001` | [tests/unit/sendboxQueue.dom.test.tsx:179](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/sendboxQueue.dom.test.tsx#L179) | A condition decides whether react#default.createElement runs |
| 31 | `REACT-001` | [tests/unit/sendboxQueue.dom.test.tsx:181](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/sendboxQueue.dom.test.tsx#L181) | A condition decides whether react#default.createElement runs |
| 32 | `REACT-001` | [tests/unit/sendboxQueue.dom.test.tsx:183](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/sendboxQueue.dom.test.tsx#L183) | A condition decides whether react#default.createElement runs |
| 33 | `REACT-001` | [tests/unit/sendboxQueue.dom.test.tsx:327](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/sendboxQueue.dom.test.tsx#L327) | A condition decides whether react#default.createElement runs |
| 34 | `REACT-001` | [tests/vitest.dom.setup.ts:44](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/vitest.dom.setup.ts#L44) | A condition decides whether react#createElement runs |
| 35 | `REACT-002` | [src/renderer/components/layout/Layout.tsx:709](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/components/layout/Layout.tsx#L709) | A condition decides whether react#default.cloneElement runs |
| 36 | `REACT-002` | [src/renderer/components/layout/Router.tsx:102](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/components/layout/Router.tsx#L102) | Unresolved argument of react#default.cloneElement |
| 37 | `REACT-002` | [src/renderer/components/settings/SettingsModal/contents/SystemModalContent/PreferenceRow.tsx:27](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/components/settings/SettingsModal/contents/SystemModalContent/PreferenceRow.tsx#L27) | A condition decides whether react#default.cloneElement runs |
| 38 | `REACT-002` | [src/renderer/pages/settings/components/SettingsSider.tsx:308](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/pages/settings/components/SettingsSider.tsx#L308) | A condition decides whether react#default.cloneElement runs |
| 39 | `REACT-007` | [src/renderer/components/layout/ShellExperience/index.tsx:72](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/components/layout/ShellExperience/index.tsx#L72) | Unresolved argument of react#default.lazy |
| 40 | `REACT-007` | [src/renderer/components/layout/ShellExperience/index.tsx:73](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/components/layout/ShellExperience/index.tsx#L73) | Unresolved argument of react#default.lazy |
| 41 | `REACT-008` | [tests/vitest.dom.setup.ts:42](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/vitest.dom.setup.ts#L42) | A condition decides whether react#forwardRef runs |
| 42 | `REACT-014` | [src/renderer/hooks/file/useUploadState.ts:133](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/hooks/file/useUploadState.ts#L133) | Unresolved argument of react#useSyncExternalStore |
| 43 | `REACT-018` | [src/renderer/hooks/system/useTabResumeEffect.ts:20](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/hooks/system/useTabResumeEffect.ts#L20) | Unresolved argument of react#useEffect |
| 44 | `REACT-018` | [src/renderer/utils/emitter.ts:121](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/utils/emitter.ts#L121) | Unresolved argument of react#useEffect |
| 45 | `REACT-020` | [tests/unit/renderer/conversation/CreateTaskDialog.dom.test.tsx:251](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/renderer/conversation/CreateTaskDialog.dom.test.tsx#L251) | Unresolved argument of react#default.Children.map |
| 46 | `REACT-020` | [tests/unit/renderer/pages/guid/components/workflow/WorkflowHeader.dom.test.tsx:45](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/tests/unit/renderer/pages/guid/components/workflow/WorkflowHeader.dom.test.tsx#L45) | Unresolved argument of react#default.Children.map |
| 47 | `REACT-DOM-003` | [src/renderer/components/Markdown/ShadowView.tsx:315](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/components/Markdown/ShadowView.tsx#L315) | A condition decides whether react-dom#default.createPortal runs |
| 48 | `REACT-DOM-003` | [src/renderer/components/media/Diff2Html.tsx:170](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/components/media/Diff2Html.tsx#L170) | A condition decides whether react-dom#default.createPortal runs |
| 49 | `REACT-DOM-003` | [src/renderer/pages/conversation/Preview/components/viewers/DiffViewer.tsx:209](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/pages/conversation/Preview/components/viewers/DiffViewer.tsx#L209) | A condition decides whether react-dom#default.createPortal runs |
| 50 | `REACT-DOM-003` | [src/renderer/pages/conversation/components/ConversationTitleMinimap/index.tsx:266](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/pages/conversation/components/ConversationTitleMinimap/index.tsx#L266) | A condition decides whether react-dom#createPortal runs |
| 51 | `REACT-DOM-003` | [src/renderer/pages/conversation/voice/VoiceConversationMode.tsx:276](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/pages/conversation/voice/VoiceConversationMode.tsx#L276) | A condition decides whether react-dom#createPortal runs |
| 52 | `REACT-DOM-003` | [src/renderer/pages/guid/components/workflow/WorkflowSurface.tsx:551](https://github.com/FerroxLabs/wayland/blob/f0c3958574e73cfccbcf4794dbbdd5c421591f74/src/renderer/pages/guid/components/workflow/WorkflowSurface.tsx#L551) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 8,708 | 0 | 2,177 |
| `vitest` | 4.1.0 | 0 | 0 | 0 | 7,774 |
| `react` | 19.2.4 | 0 | 4,050 | 25 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 565 |
| `react-i18next` | 17.0.8 | 0 | 0 | 0 | 485 |
| `jsonwebtoken` | 9.0.3 | 1 | 62 | 7 | 3 |
| `express` | 5.2.1 | 0 | 30 | 7 | 5 |
| `@testing-library/user-event` | 14.6.1 | 0 | 33 | 0 | 0 |
| `multer` | 2.3.0 | 0 | 30 | 3 | 0 |
| `nodemailer` | 9.1.1 | 0 | 0 | 0 | 17 |
| `react-dom` | 19.2.4 | 0 | 9 | 6 | 0 |
| `i18next` | 26.2.0 | 0 | 0 | 0 | 9 |
| `axios` | 1.20.0 | 0 | 6 | 0 | 2 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 7 |
| `jose` | 6.2.3 | 0 | 3 | 2 | 1 |
| `cors` | 2.8.6 | 0 | 1 | 2 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `openai` | 5.23.2 | 0 | 0 | 0 | 1 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 1 |
| `@anthropic-ai/sdk` | 0.96.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **12,933** | **52** | **11,047** |

<details>
<summary>Results by rule (130 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 7 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 10 | 1 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 1 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 6 | 3 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 0 | 0 | 0 | 1 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 0 | 0 | 1 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 0 | 0 | 1 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 1 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 6 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 5 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 3 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 6 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 6 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 6 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 6 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 6 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 3 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 3 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 6 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 3 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 1 | 2 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 4 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 4 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 3 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 4 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 4 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 4 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 4 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 4 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 233 | 13 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 4 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 8 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 25 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 83 | 2 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 773 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 444 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2,478 | 2 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 2 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 8 | 6 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-005`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 482 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,666 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 621 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1,666 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 621 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1,666 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 110 | 0 | 511 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1,238 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 493 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,666 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 621 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 3 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 3 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 6 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 6 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 4 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 4 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 6 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 483 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1,836 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 634 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4,591 |
| [`VITEST-005`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270) | 0 | 0 | 0 | 6 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 223 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 8 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 7 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 2 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 143 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 28 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 51 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 324 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.96.0 (rules cover 1.x), `i18next` 26.2.0 (rules cover 27.x), `nodemailer` 9.1.1 (rules cover 10.x), `openai` 5.23.2 (rules cover 7.x), `pino` 9.14.0 (rules cover 10.x), `react-i18next` 17.0.8 (rules cover 18.x), `vite` 6.4.3 (rules cover 8.x), `vitest` 4.1.0 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 186 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`7zip-bin`, `@agentclientprotocol/sdk`, `@arco-design/web-react`, `@aws-sdk/client-bedrock`, `@codemirror/lang-css`, `@codemirror/lang-html`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/language`, `@codemirror/state`, `@codemirror/view`, `@discordjs/voice`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@electron/fuses`, `@electron/notarize`, `@floating-ui/react`, `@fontsource-variable/inter`, `@google-cloud/pubsub`, `@google/genai`, `@grammyjs/transformer-throttler`, `@hpke/chacha20poly1305`, `@hpke/core`, `@hpke/dhkem-x25519`, `@huggingface/transformers`, `@icon-park/react`, `@larksuiteoapi/node-sdk`, `@line/bot-sdk`, `@lydell/node-pty`, `@modelcontextprotocol/sdk`, `@noble/ciphers`, `@noble/hashes`, `@office-ai/aioncli-core`, `@office-ai/platform`, `@playwright/test`, `@sentry/electron`, `@sentry/vite-plugin`, `@slack/bolt`, `@slack/web-api`, `@testing-library/jest-dom`, `@tiptap/core`, `@tiptap/extension-bubble-menu`, `@tiptap/extension-collaboration`, `@tiptap/extension-drag-handle`, `@tiptap/extension-drag-handle-react`, `@tiptap/extension-floating-menu`, `@tiptap/extension-link`, `@tiptap/extension-node-range`, `@tiptap/extension-placeholder`, `@tiptap/extension-table`, `@tiptap/extension-table-cell`, `@tiptap/extension-table-header`, `@tiptap/extension-table-row`, `@tiptap/extension-task-item`, `@tiptap/extension-task-list`, `@tiptap/extension-typography`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@types/better-sqlite3`, `@types/cookie`, `@types/cookie-parser`, `@types/cors`, `@types/dompurify`, `@types/html-to-text`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/qrcode-terminal`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/semver`, `@types/turndown`, `@types/ws`, `@types/zxcvbn`, `@uiw/codemirror-extensions-langs`, `@uiw/react-codemirror`, `@vitest/coverage-v8`, `@wecom/aibot-node-sdk`, `@whiskeysockets/baileys`, `@xterm/addon-fit`, `@xterm/xterm`, `ajv`, `ajv-formats`, `axe-core`, `bcryptjs`, `better-sqlite3`, `buffer`, `canonicalize`, `classnames`, `cmdk`, `cookie`, `croner`, `cross-env`, `diff`, `diff2html`, `dingtalk-stream`, `discord.js`, `docx`, `dompurify`, `dotenv`, `electron`, `electron-builder`, `electron-devtools-installer`, `electron-log`, `electron-squirrel-startup`, `electron-updater`, `electron-vite`, `esbuild`, `eventemitter3`, `express-rate-limit`, `fake-indexeddb`, `fix-path`, `google-auth-library`, `grammy`, `html-to-text`, `husky`, `imapflow`, `irc-framework`, `jest`, `jest-diff`, `jimp`, `js-yaml`, `jsdom`, `jsonrepair`, `jszip`, `katex`, `keytar`, `lint-staged`, `lucide-react`, `mammoth`, `matrix-js-sdk`, `mermaid`, `nostr-tools`, `officeparser`, `onnxruntime-web`, `opusscript`, `oxfmt`, `oxlint`, `patch-package`, `png-chunk-text`, `png-chunks-extract`, `process`, `qrcode-terminal`, `qrcode.react`, `react-markdown`, `react-router-dom`, `react-syntax-highlighter`, `react-virtuoso`, `rehype-katex`, `rehype-raw`, `remark-breaks`, `remark-gfm`, `remark-math`, `semver`, `sharp`, `smol-toml`, `socket.io-client`, `stream-browserify`, `streamdown`, `strip-json-comments`, `swr`, `tiny-csrf`, `tiptap-markdown`, `tmi.js`, `ts-node`, `tsx`, `turndown`, `turndown-plugin-gfm`, `tweetnacl`, `twilio`, `typescript`, `undici`, `unocss`, `unocss-preset-extra`, `vite-plugin-static-copy`, `web-tree-sitter`, `whatsapp-web.js`, `ws`, `xlsx-republish`, `xml2js`, `zxcvbn`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FerroxLabs/wayland.git
cd wayland
git checkout f0c3958574e73cfccbcf4794dbbdd5c421591f74
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
