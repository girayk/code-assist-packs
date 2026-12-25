# Blockigaming/KovaGPT

The scan reported no problems. 89 of the 3,139 checks stayed open.

| | |
|---|---|
| Project | [Blockigaming/KovaGPT](https://github.com/Blockigaming/KovaGPT) |
| Commit | [`8c005c9`](https://github.com/Blockigaming/KovaGPT/tree/8c005c9cc7d5032e4c987e79b8467f45de687a94) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,621 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,139 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,019 | The code follows the rule |
| Open | 89 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 31 | The rule does not concern this place or the installed version |
| **Total** | **3,139** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Blockigaming__KovaGPT.csv](Blockigaming__KovaGPT.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 76 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| **Total** | **89** | |

<details>
<summary>All 89 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [tests/unit/composer-controls-rendering.test.mjs:162](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/composer-controls-rendering.test.mjs#L162) | A condition decides whether react#default.createElement runs |
| 2 | `REACT-002` | [src/components/auth/ClerkSafe.tsx:1206](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/components/auth/ClerkSafe.tsx#L1206) | A condition decides whether react#cloneElement runs |
| 3 | `REACT-007` | [src/components/PlatformRuntime.tsx:16](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/components/PlatformRuntime.tsx#L16) | A condition decides whether react#lazy runs |
| 4 | `REACT-013` | [src/components/SyncRuntimeLoader.tsx:18](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/components/SyncRuntimeLoader.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [src/components/ui/attachment-preview-dock.ts:15](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/components/ui/attachment-preview-dock.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-013` | [src/hooks/use-time-format-preference.ts:49](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/hooks/use-time-format-preference.ts#L49) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-014` | [src/components/SyncRuntimeLoader.tsx:18](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/components/SyncRuntimeLoader.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-014` | [src/components/ui/attachment-preview-dock.ts:15](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/components/ui/attachment-preview-dock.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-014` | [src/hooks/use-time-format-preference.ts:49](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/hooks/use-time-format-preference.ts#L49) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-DOM-003` | [src/components/Sidebar.tsx:1224](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/components/Sidebar.tsx#L1224) | Unresolved argument of react-dom#createPortal |
| 11 | `SUPABASE-002` | [sites-server/index.mjs:10](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/sites-server/index.mjs#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 12 | `SUPABASE-002` | [src/integrations/oauth-lifecycle.server.ts:32](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/integrations/oauth-lifecycle.server.ts#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 13 | `SUPABASE-002` | [src/integrations/supabase/client.server.ts:22](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/integrations/supabase/client.server.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 14 | `SUPABASE-002` | [src/integrations/supabase/client.ts:236](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/integrations/supabase/client.ts#L236) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-002` | [src/integrations/supabase/client.ts:257](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/integrations/supabase/client.ts#L257) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-002` | [src/lib/ai/accounting.server.ts:24](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/ai/accounting.server.ts#L24) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-002` | [src/lib/api-auth.server.ts:110](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/api-auth.server.ts#L110) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-002` | [src/lib/api-auth.server.ts:127](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/api-auth.server.ts#L127) | A condition decides whether @supabase/supabase-js#createClient runs |
| 19 | `SUPABASE-002` | [src/lib/api-auth.server.ts:172](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/api-auth.server.ts#L172) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-002` | [src/lib/google-oauth.server.ts:59](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/google-oauth.server.ts#L59) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `SUPABASE-002` | [src/lib/google-tools.server.ts:779](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/google-tools.server.ts#L779) | Unresolved argument of @supabase/supabase-js#createClient |
| 22 | `SUPABASE-002` | [src/lib/hosted-native-oauth-runtime.ts:179](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/hosted-native-oauth-runtime.ts#L179) | Unresolved argument of @supabase/supabase-js#createClient |
| 23 | `SUPABASE-002` | [src/lib/kova-apple-auth.server.ts:151](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/kova-apple-auth.server.ts#L151) | Unresolved argument of @supabase/supabase-js#createClient |
| 24 | `SUPABASE-002` | [src/lib/mcp/index.ts:71](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/mcp/index.ts#L71) | Unresolved argument of @supabase/supabase-js#createClient |
| 25 | `SUPABASE-002` | [src/lib/mcp/index.ts:93](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/mcp/index.ts#L93) | Unresolved argument of @supabase/supabase-js#createClient |
| 26 | `SUPABASE-002` | [src/lib/pricing/developer-billing.server.ts:74](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/pricing/developer-billing.server.ts#L74) | Unresolved argument of @supabase/supabase-js#createClient |
| 27 | `SUPABASE-002` | [src/lib/pricing/developer-funding.server.ts:39](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/pricing/developer-funding.server.ts#L39) | Unresolved argument of @supabase/supabase-js#createClient |
| 28 | `SUPABASE-002` | [src/lib/pricing/developer-platform.server.ts:39](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/pricing/developer-platform.server.ts#L39) | Unresolved argument of @supabase/supabase-js#createClient |
| 29 | `SUPABASE-002` | [src/routes/api/internal/work-browser.ts:48](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/api/internal/work-browser.ts#L48) | Unresolved argument of @supabase/supabase-js#createClient |
| 30 | `SUPABASE-002` | [src/routes/api/internal/work-execution.ts:94](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/api/internal/work-execution.ts#L94) | Unresolved argument of @supabase/supabase-js#createClient |
| 31 | `SUPABASE-002` | [src/routes/api/public/help-submit.ts:165](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/api/public/help-submit.ts#L165) | Unresolved argument of @supabase/supabase-js#createClient |
| 32 | `SUPABASE-002` | [src/routes/email/unsubscribe.ts:27](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/email/unsubscribe.ts#L27) | Unresolved argument of @supabase/supabase-js#createClient |
| 33 | `SUPABASE-002` | [tests/api/hosted-auth-memory-boundary.test.mjs:81](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/api/hosted-auth-memory-boundary.test.mjs#L81) | Unresolved argument of @supabase/supabase-js#createClient |
| 34 | `SUPABASE-002` | [tests/unit/generation-token-headroom.test.mjs:33](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/generation-token-headroom.test.mjs#L33) | Unresolved argument of @supabase/supabase-js#createClient |
| 35 | `SUPABASE-002` | [tests/unit/hosted-native-oauth-sdk.test.mjs:184](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/hosted-native-oauth-sdk.test.mjs#L184) | Unresolved argument of @supabase/supabase-js#createClient |
| 36 | `SUPABASE-002` | [tests/unit/hosted-session-write-fence.test.mjs:124](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/hosted-session-write-fence.test.mjs#L124) | Unresolved argument of @supabase/supabase-js#createClient |
| 37 | `SUPABASE-003` | [sites-server/index.mjs:10](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/sites-server/index.mjs#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 38 | `SUPABASE-003` | [src/integrations/oauth-lifecycle.server.ts:32](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/integrations/oauth-lifecycle.server.ts#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 39 | `SUPABASE-003` | [src/integrations/supabase/client.server.ts:22](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/integrations/supabase/client.server.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 40 | `SUPABASE-003` | [src/integrations/supabase/client.ts:236](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/integrations/supabase/client.ts#L236) | Unresolved argument of @supabase/supabase-js#createClient |
| 41 | `SUPABASE-003` | [src/integrations/supabase/client.ts:257](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/integrations/supabase/client.ts#L257) | Unresolved argument of @supabase/supabase-js#createClient |
| 42 | `SUPABASE-003` | [src/lib/ai/accounting.server.ts:24](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/ai/accounting.server.ts#L24) | Unresolved argument of @supabase/supabase-js#createClient |
| 43 | `SUPABASE-003` | [src/lib/api-auth.server.ts:110](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/api-auth.server.ts#L110) | Unresolved argument of @supabase/supabase-js#createClient |
| 44 | `SUPABASE-003` | [src/lib/api-auth.server.ts:127](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/api-auth.server.ts#L127) | A condition decides whether @supabase/supabase-js#createClient runs |
| 45 | `SUPABASE-003` | [src/lib/api-auth.server.ts:172](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/api-auth.server.ts#L172) | Unresolved argument of @supabase/supabase-js#createClient |
| 46 | `SUPABASE-003` | [src/lib/google-oauth.server.ts:59](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/google-oauth.server.ts#L59) | Unresolved argument of @supabase/supabase-js#createClient |
| 47 | `SUPABASE-003` | [src/lib/google-tools.server.ts:779](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/google-tools.server.ts#L779) | Unresolved argument of @supabase/supabase-js#createClient |
| 48 | `SUPABASE-003` | [src/lib/hosted-native-oauth-runtime.ts:179](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/hosted-native-oauth-runtime.ts#L179) | Unresolved argument of @supabase/supabase-js#createClient |
| 49 | `SUPABASE-003` | [src/lib/kova-apple-auth.server.ts:151](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/kova-apple-auth.server.ts#L151) | Unresolved argument of @supabase/supabase-js#createClient |
| 50 | `SUPABASE-003` | [src/lib/mcp/index.ts:71](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/mcp/index.ts#L71) | Unresolved argument of @supabase/supabase-js#createClient |
| 51 | `SUPABASE-003` | [src/lib/mcp/index.ts:93](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/mcp/index.ts#L93) | Unresolved argument of @supabase/supabase-js#createClient |
| 52 | `SUPABASE-003` | [src/lib/pricing/developer-billing.server.ts:74](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/pricing/developer-billing.server.ts#L74) | Unresolved argument of @supabase/supabase-js#createClient |
| 53 | `SUPABASE-003` | [src/lib/pricing/developer-funding.server.ts:39](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/pricing/developer-funding.server.ts#L39) | Unresolved argument of @supabase/supabase-js#createClient |
| 54 | `SUPABASE-003` | [src/lib/pricing/developer-platform.server.ts:39](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/pricing/developer-platform.server.ts#L39) | Unresolved argument of @supabase/supabase-js#createClient |
| 55 | `SUPABASE-003` | [src/routes/api/internal/work-browser.ts:48](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/api/internal/work-browser.ts#L48) | Unresolved argument of @supabase/supabase-js#createClient |
| 56 | `SUPABASE-003` | [src/routes/api/internal/work-execution.ts:94](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/api/internal/work-execution.ts#L94) | Unresolved argument of @supabase/supabase-js#createClient |
| 57 | `SUPABASE-003` | [src/routes/api/public/help-submit.ts:165](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/api/public/help-submit.ts#L165) | Unresolved argument of @supabase/supabase-js#createClient |
| 58 | `SUPABASE-003` | [src/routes/email/unsubscribe.ts:27](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/email/unsubscribe.ts#L27) | Unresolved argument of @supabase/supabase-js#createClient |
| 59 | `SUPABASE-003` | [tests/api/hosted-auth-memory-boundary.test.mjs:81](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/api/hosted-auth-memory-boundary.test.mjs#L81) | Unresolved argument of @supabase/supabase-js#createClient |
| 60 | `SUPABASE-003` | [tests/unit/generation-token-headroom.test.mjs:33](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/generation-token-headroom.test.mjs#L33) | Unresolved argument of @supabase/supabase-js#createClient |
| 61 | `SUPABASE-003` | [tests/unit/hosted-native-oauth-sdk.test.mjs:184](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/hosted-native-oauth-sdk.test.mjs#L184) | Unresolved argument of @supabase/supabase-js#createClient |
| 62 | `SUPABASE-003` | [tests/unit/hosted-session-write-fence.test.mjs:124](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/hosted-session-write-fence.test.mjs#L124) | Unresolved argument of @supabase/supabase-js#createClient |
| 63 | `SUPABASE-006` | [src/lib/api-auth.server.ts:127](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/api-auth.server.ts#L127) | A condition decides whether @supabase/supabase-js#createClient runs |
| 64 | `SUPABASE-006` | [tests/api/hosted-auth-memory-boundary.test.mjs:81](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/api/hosted-auth-memory-boundary.test.mjs#L81) | Cannot verify @supabase/supabase-js#createClient schema |
| 65 | `SUPABASE-006` | [tests/unit/generation-token-headroom.test.mjs:33](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/generation-token-headroom.test.mjs#L33) | Cannot verify @supabase/supabase-js#createClient schema |
| 66 | `SUPABASE-006` | [tests/unit/hosted-native-oauth-sdk.test.mjs:184](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/hosted-native-oauth-sdk.test.mjs#L184) | Cannot verify @supabase/supabase-js#createClient schema |
| 67 | `SUPABASE-006` | [tests/unit/hosted-session-write-fence.test.mjs:124](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/hosted-session-write-fence.test.mjs#L124) | Cannot verify @supabase/supabase-js#createClient schema |
| 68 | `TQ-QUERY-002` | [src/routes/\_\_root.tsx:469](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/__root.tsx#L469) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 69 | `TQ-QUERY-012` | [src/routes/brain.tsx:113](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/brain.tsx#L113) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [src/routes/summary.tsx:335](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/summary.tsx#L335) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [src/routes/summary.tsx:341](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/summary.tsx#L341) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [src/routes/summary.tsx:347](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/summary.tsx#L347) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [src/routes/summary.tsx:353](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/summary.tsx#L353) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [src/routes/summary.tsx:359](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/summary.tsx#L359) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [src/routes/summary.tsx:377](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/summary.tsx#L377) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [src/routes/summary.tsx:383](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/summary.tsx#L383) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-ROUTER-004` | [src/router.tsx:25](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/router.tsx#L25) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 78 | `TQ-ROUTER-004` | [tests/ui-foundations/fixture/main.tsx:255](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/ui-foundations/fixture/main.tsx#L255) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 79 | `TQ-ROUTER-004` | [tests/ui-foundations/fixture/palette.tsx:44](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/ui-foundations/fixture/palette.tsx#L44) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 80 | `TQ-ROUTER-004` | [tests/unit/public-loading-policy.test.mjs:20](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/unit/public-loading-policy.test.mjs#L20) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 81 | `TQ-ROUTER-005` | [tests/ui-foundations/fixture/main.tsx:262](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/ui-foundations/fixture/main.tsx#L262) | Cannot verify @tanstack/react-router#RouterProvider router |
| 82 | `TQ-ROUTER-005` | [tests/ui-foundations/fixture/palette.tsx:50](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/tests/ui-foundations/fixture/palette.tsx#L50) | Cannot verify @tanstack/react-router#RouterProvider router |
| 83 | `TQ-ROUTER-008` | [src/routes/$section.$articleSlug.tsx:33](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/%24section.%24articleSlug.tsx#L33) | A condition decides whether @tanstack/react-router#redirect runs |
| 84 | `TQ-ROUTER-008` | [src/routes/$section.$category.$articleSlug.tsx:11](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/%24section.%24category.%24articleSlug.tsx#L11) | A condition decides whether @tanstack/react-router#redirect runs |
| 85 | `TQ-ROUTER-008` | [src/routes/$slug.tsx:99](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/%24slug.tsx#L99) | A condition decides whether @tanstack/react-router#redirect runs |
| 86 | `TQ-ROUTER-008` | [src/routes/assistants.$assistantSlug.tsx:11](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/routes/assistants.%24assistantSlug.tsx#L11) | A condition decides whether @tanstack/react-router#redirect runs |
| 87 | `ZOD-056` | [src/lib/connector-submissions.functions.ts:224](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/connector-submissions.functions.ts#L224) | A condition decides whether zod#z.string runs |
| 88 | `ZOD-056` | [src/lib/inbox.server.ts:424](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/inbox.server.ts#L424) | A condition decides whether zod#z.string runs |
| 89 | `ZOD-056` | [src/lib/library-images.functions.ts:251](https://github.com/Blockigaming/KovaGPT/blob/8c005c9cc7d5032e4c987e79b8467f45de687a94/src/lib/library-images.functions.ts#L251) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 1,819 | 9 | 0 |
| `zod` | 4.6.7 | 0 | 780 | 3 | 0 |
| `@tanstack/react-router` | 1.170.41 | 0 | 307 | 10 | 0 |
| `@supabase/supabase-js` | 2.112.3 | 0 | 42 | 57 | 0 |
| `@tanstack/react-query` | 5.101.4 | 0 | 58 | 9 | 0 |
| `stripe` | 22.6.0 | 0 | 0 | 0 | 15 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 12 |
| `react-dom` | 19.2.8 | 0 | 9 | 1 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 4 |
| `openai` | 7.30.0 | 0 | 2 | 0 | 0 |
| `playwright` | 1.56.0 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3,019** | **89** | **31** |

<details>
<summary>Results by rule (72 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 35 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 44 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 71 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 9 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 20 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 20 | 3 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 610 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 104 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 894 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 8 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 3 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 3 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 3 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 3 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 3 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 7 | 26 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 7 | 26 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 28 | 5 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 8 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 4 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 6 | 4 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 21 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 242 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 202 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 53 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 40 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 473 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `stripe` 22.6.0 (rules cover 23.x), `vite` 7.3.8 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 86 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apple/app-store-server-library`, `@cloudflare/vite-plugin`, `@electric-sql/pglite`, `@eslint/js`, `@pdf-lib/fontkit`, `@playwright/test`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-select`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@react-email/components`, `@react-email/render`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@tailwindcss/vite`, `@tanstack/history`, `@tanstack/react-start`, `@tanstack/router-core`, `@tanstack/router-plugin`, `@types/d3-geo`, `@types/geojson`, `@types/node`, `@types/prismjs`, `@types/react`, `@types/react-dom`, `@types/topojson-client`, `argon2`, `class-variance-authority`, `clsx`, `cmdk`, `d3-geo`, `docx`, `electron`, `electron-builder`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fast-xml-parser`, `fflate`, `gifenc`, `globals`, `h3-v2`, `katex`, `lucide-react`, `maplibre-gl`, `mermaid`, `nitro`, `pdf-lib`, `pdfjs-dist`, `prettier`, `prismjs`, `react-day-picker`, `react-email`, `react-markdown`, `recharts`, `rehype-katex`, `remark-gfm`, `remark-math`, `seroval`, `sonner`, `srvx`, `supabase`, `tailwind-merge`, `topojson-client`, `tw-animate-css`, `typescript`, `typescript-eslint`, `us-atlas`, `vite-tsconfig-paths`, `world-atlas`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Blockigaming/KovaGPT.git
cd KovaGPT
git checkout 8c005c9cc7d5032e4c987e79b8467f45de687a94
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
