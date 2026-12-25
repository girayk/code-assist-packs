# claude-dev-suite/claude-dev-suite

The scan reported 3 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [claude-dev-suite/claude-dev-suite](https://github.com/claude-dev-suite/claude-dev-suite) |
| Commit | [`522d405`](https://github.com/claude-dev-suite/claude-dev-suite/tree/522d40571fb34a2863f3bf92164e0f54046226e9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,043 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,032 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 4,585 | The code follows the rule |
| Open | 107 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 337 | The rule does not concern this place or the installed version |
| **Total** | **5,032** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [claude-dev-suite__claude-dev-suite.csv.gz](claude-dev-suite__claude-dev-suite.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TLUE-029`, 3 places

| | |
|---|---|
| Rule | `TLUE-029` ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23)) |
| Severity | Warning |
| Library | `@testing-library/user-event` 14.6.7 |
| Review | Confirmed by reading the code |

**Problem.** `type(element, text, options)` on a `setup()` instance destructures only `skipClick`, `skipAutoClose`, `initialSelectionStart` and `initialSelectionEnd`; every other option in that object, notably `delay`, is silently ignored.

**Fix.** Configure the instance: `const user = userEvent.setup({ delay: null })`, then `await user.type(input, 'text')`.

<details>
<summary>All 3 places</summary>

- [configurator/dashboard/src/components/orchestrator/\_\_tests\_\_/ChatInput.test.tsx:449](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/src/components/orchestrator/__tests__/ChatInput.test.tsx#L449)
- [configurator/dashboard/src/components/orchestrator/\_\_tests\_\_/ChatInput.test.tsx:474](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/src/components/orchestrator/__tests__/ChatInput.test.tsx#L474)
- [configurator/dashboard/src/components/orchestrator/\_\_tests\_\_/ChatInput.test.tsx:503](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/src/components/orchestrator/__tests__/ChatInput.test.tsx#L503)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 97 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **107** | |

<details>
<summary>All 107 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [configurator/dashboard/server/src/server.ts:108](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/server.ts#L108) | Cannot verify cors#default origin |
| 2 | `EXPRESS-005` | [configurator/dashboard/server/src/server.ts:121](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/server.ts#L121) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [configurator/dashboard/server/tests/audit-2026-tier4.test.ts:141](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/audit-2026-tier4.test.ts#L141) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/analytics.routes.test.ts:77](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/analytics.routes.test.ts#L77) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/custom-agents.routes.test.ts:46](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/custom-agents.routes.test.ts#L46) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/files.routes.test.ts:35](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/files.routes.test.ts#L35) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/git.routes.test.ts:63](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/git.routes.test.ts#L63) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/hooks.routes.test.ts:40](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/hooks.routes.test.ts#L40) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/logging.routes.test.ts:76](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/logging.routes.test.ts#L76) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/management.routes.test.ts:49](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/management.routes.test.ts#L49) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/orchestrator.routes.test.ts:41](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/orchestrator.routes.test.ts#L41) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/rules.routes.test.ts:31](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/rules.routes.test.ts#L31) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [configurator/dashboard/server/tests/routes/templates.routes.test.ts:55](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/routes/templates.routes.test.ts#L55) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [configurator/dashboard/server/tests/security-codeql.test.ts:30](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/security-codeql.test.ts#L30) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [configurator/dashboard/server/tests/security-findings-2025.test.ts:96](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/security-findings-2025.test.ts#L96) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [configurator/dashboard/server/tests/security-hardening.test.ts:57](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/security-hardening.test.ts#L57) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [configurator/dashboard/server/tests/security-hardening.test.ts:64](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/security-hardening.test.ts#L64) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-007` | [configurator/dashboard/server/src/routes/agents.routes.ts:52](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/agents.routes.ts#L52) | A condition decides whether express#Router runs |
| 19 | `EXPRESS-007` | [configurator/dashboard/server/src/routes/analytics.routes.ts:312](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/analytics.routes.ts#L312) | Unresolved argument of express#Router |
| 20 | `EXPRESS-007` | [configurator/dashboard/server/src/routes/code-review.routes.ts:290](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/code-review.routes.ts#L290) | A condition decides whether express#Router runs |
| 21 | `EXPRESS-007` | [configurator/dashboard/server/src/routes/custom-agents.routes.ts:831](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/custom-agents.routes.ts#L831) | A condition decides whether express#Router runs |
| 22 | `EXPRESS-007` | [configurator/dashboard/server/src/routes/hooks.routes.ts:259](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/hooks.routes.ts#L259) | A condition decides whether express#Router runs |
| 23 | `EXPRESS-007` | [configurator/dashboard/server/src/routes/live-performance.routes.ts:379](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/live-performance.routes.ts#L379) | A condition decides whether express#Router runs |
| 24 | `EXPRESS-007` | [configurator/dashboard/server/src/routes/management.routes.ts:126](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/management.routes.ts#L126) | A condition decides whether express#Router runs |
| 25 | `EXPRESS-007` | [configurator/dashboard/server/src/routes/templates.routes.ts:78](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/templates.routes.ts#L78) | A condition decides whether express#Router runs |
| 26 | `EXPRESS-007` | [configurator/dashboard/server/tests/security-findings-2025.test.ts:244](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/tests/security-findings-2025.test.ts#L244) | A condition decides whether express#default runs |
| 27 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/codegen.routes.ts:122](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/codegen.routes.ts#L122) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/codegen.routes.ts:166](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/codegen.routes.ts#L166) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/codegen.routes.ts:187](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/codegen.routes.ts#L187) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/codegen.routes.ts:208](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/codegen.routes.ts#L208) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/codegen.routes.ts:250](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/codegen.routes.ts#L250) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/codegen.routes.ts:280](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/codegen.routes.ts#L280) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/codegen.routes.ts:317](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/codegen.routes.ts#L317) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/credentials.routes.ts:65](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/credentials.routes.ts#L65) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/credentials.routes.ts:114](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/credentials.routes.ts#L114) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/custom-agents.routes.ts:277](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/custom-agents.routes.ts#L277) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/custom-agents.routes.ts:615](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/custom-agents.routes.ts#L615) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/custom-agents.routes.ts:822](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/custom-agents.routes.ts#L822) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/detection.routes.ts:53](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/detection.routes.ts#L53) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/detection.routes.ts:65](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/detection.routes.ts#L65) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/detection.routes.ts:87](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/detection.routes.ts#L87) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/detection.routes.ts:99](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/detection.routes.ts#L99) | Unresolved argument of express#Router |
| 43 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/detection.routes.ts:119](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/detection.routes.ts#L119) | Unresolved argument of express#Router |
| 44 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:206](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L206) | Unresolved argument of express#Router |
| 45 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:237](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L237) | Unresolved argument of express#Router |
| 46 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:268](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L268) | Unresolved argument of express#Router |
| 47 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:299](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L299) | Unresolved argument of express#Router |
| 48 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:330](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L330) | Unresolved argument of express#Router |
| 49 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:365](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L365) | Unresolved argument of express#Router |
| 50 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:463](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L463) | Unresolved argument of express#Router |
| 51 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:494](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L494) | Unresolved argument of express#Router |
| 52 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:560](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L560) | Unresolved argument of express#Router |
| 53 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:592](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L592) | Unresolved argument of express#Router |
| 54 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:623](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L623) | Unresolved argument of express#Router |
| 55 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:654](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L654) | Unresolved argument of express#Router |
| 56 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:759](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L759) | Unresolved argument of express#Router |
| 57 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:790](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L790) | Unresolved argument of express#Router |
| 58 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/git.routes.ts:821](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/git.routes.ts#L821) | Unresolved argument of express#Router |
| 59 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/hooks.routes.ts:28](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/hooks.routes.ts#L28) | Unresolved argument of express#Router |
| 60 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/hooks.routes.ts:45](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/hooks.routes.ts#L45) | Unresolved argument of express#Router |
| 61 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/hooks.routes.ts:83](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/hooks.routes.ts#L83) | Unresolved argument of express#Router |
| 62 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/installation.routes.ts:30](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/installation.routes.ts#L30) | Unresolved argument of express#Router |
| 63 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/installation.routes.ts:60](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/installation.routes.ts#L60) | Unresolved argument of express#Router |
| 64 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/installation.routes.ts:81](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/installation.routes.ts#L81) | Unresolved argument of express#Router |
| 65 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/installation.routes.ts:106](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/installation.routes.ts#L106) | Unresolved argument of express#Router |
| 66 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/installation.routes.ts:134](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/installation.routes.ts#L134) | Unresolved argument of express#Router |
| 67 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/installation.routes.ts:150](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/installation.routes.ts#L150) | Unresolved argument of express#Router |
| 68 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/logging.routes.ts:166](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/logging.routes.ts#L166) | Unresolved argument of express#Router |
| 69 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/logging.routes.ts:184](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/logging.routes.ts#L184) | Unresolved argument of express#Router |
| 70 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/management.routes.ts:47](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/management.routes.ts#L47) | Unresolved argument of express#Router |
| 71 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/management.routes.ts:80](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/management.routes.ts#L80) | Unresolved argument of express#Router |
| 72 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/management.routes.ts:113](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/management.routes.ts#L113) | Unresolved argument of express#Router |
| 73 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/management.routes.ts:150](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/management.routes.ts#L150) | Unresolved argument of express#Router |
| 74 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/orchestrator.routes.ts:57](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/orchestrator.routes.ts#L57) | Unresolved argument of express#Router |
| 75 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/orchestrator.routes.ts:58](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/orchestrator.routes.ts#L58) | Unresolved argument of express#Router |
| 76 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/orchestrator.routes.ts:78](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/orchestrator.routes.ts#L78) | Unresolved argument of express#Router |
| 77 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/orchestrator.routes.ts:124](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/orchestrator.routes.ts#L124) | Unresolved argument of express#Router |
| 78 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/recipes.routes.ts:96](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/recipes.routes.ts#L96) | Unresolved argument of express#Router |
| 79 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/recipes.routes.ts:138](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/recipes.routes.ts#L138) | Unresolved argument of express#Router |
| 80 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/recipes.routes.ts:179](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/recipes.routes.ts#L179) | Unresolved argument of express#Router |
| 81 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/recipes.routes.ts:227](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/recipes.routes.ts#L227) | Unresolved argument of express#Router |
| 82 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/recipes.routes.ts:274](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/recipes.routes.ts#L274) | Unresolved argument of express#Router |
| 83 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/recipes.routes.ts:324](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/recipes.routes.ts#L324) | Unresolved argument of express#Router |
| 84 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/recipes.routes.ts:372](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/recipes.routes.ts#L372) | Unresolved argument of express#Router |
| 85 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/reinstall.routes.ts:61](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/reinstall.routes.ts#L61) | Unresolved argument of express#Router |
| 86 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/reinstall.routes.ts:100](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/reinstall.routes.ts#L100) | Unresolved argument of express#Router |
| 87 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/reinstall.routes.ts:144](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/reinstall.routes.ts#L144) | Unresolved argument of express#Router |
| 88 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/reinstall.routes.ts:174](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/reinstall.routes.ts#L174) | Unresolved argument of express#Router |
| 89 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/reinstall.routes.ts:214](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/reinstall.routes.ts#L214) | Unresolved argument of express#Router |
| 90 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/release-check.routes.ts:32](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/release-check.routes.ts#L32) | Unresolved argument of express#Router |
| 91 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/templates.routes.ts:34](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/templates.routes.ts#L34) | Unresolved argument of express#Router |
| 92 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/templates.routes.ts:65](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/templates.routes.ts#L65) | Unresolved argument of express#Router |
| 93 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/templates.routes.ts:102](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/templates.routes.ts#L102) | Unresolved argument of express#Router |
| 94 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/templates.routes.ts:131](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/templates.routes.ts#L131) | Unresolved argument of express#Router |
| 95 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/upgrade.routes.ts:60](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/upgrade.routes.ts#L60) | Unresolved argument of express#Router |
| 96 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/upgrade.routes.ts:103](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/upgrade.routes.ts#L103) | Unresolved argument of express#Router |
| 97 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/upgrade.routes.ts:154](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/upgrade.routes.ts#L154) | Unresolved argument of express#Router |
| 98 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/upgrade.routes.ts:215](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/upgrade.routes.ts#L215) | Unresolved argument of express#Router |
| 99 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/upgrade.routes.ts:336](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/upgrade.routes.ts#L336) | Unresolved argument of express#Router |
| 100 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/upgrade.routes.ts:384](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/upgrade.routes.ts#L384) | Unresolved argument of express#Router |
| 101 | `EXPRESS-022` | [configurator/dashboard/server/src/routes/usage.routes.ts:101](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/usage.routes.ts#L101) | Unresolved argument of express#Router |
| 102 | `MULTER-004` | [configurator/dashboard/server/src/routes/codegen.routes.ts:43](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/codegen.routes.ts#L43) | Cannot verify multer#default limits.fileSize |
| 103 | `MULTER-004` | [configurator/dashboard/server/src/routes/custom-agents.routes.ts:48](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/custom-agents.routes.ts#L48) | Cannot verify multer#default limits.fileSize |
| 104 | `MULTER-004` | [configurator/dashboard/server/src/routes/custom-agents.routes.ts:123](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/server/src/routes/custom-agents.routes.ts#L123) | Cannot verify multer#default limits.fileSize |
| 105 | `REACT-DOM-003` | [configurator/dashboard/src/components/tutorial/TutorialProvider.tsx:310](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/src/components/tutorial/TutorialProvider.tsx#L310) | Unresolved argument of react-dom#createPortal |
| 106 | `TLUE-011` | [configurator/dashboard/src/components/common/\_\_tests\_\_/Modal.test.tsx:91](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/src/components/common/__tests__/Modal.test.tsx#L91) | A condition decides whether @testing-library/user-event#default.setup runs |
| 107 | `TLUE-030` | [configurator/dashboard/src/components/common/\_\_tests\_\_/Modal.test.tsx:91](https://github.com/claude-dev-suite/claude-dev-suite/blob/522d40571fb34a2863f3bf92164e0f54046226e9/configurator/dashboard/src/components/common/__tests__/Modal.test.tsx#L91) | A condition decides whether @testing-library/user-event#default.setup runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,015 | 0 | 306 |
| `supertest` | 7.2.2 | 0 | 1,030 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 847 | 0 | 0 |
| `react` | 19.3.0 | 0 | 550 | 0 | 0 |
| `express` | 5.2.1 | 0 | 377 | 100 | 16 |
| `vitest` | 5.0.5 | 0 | 427 | 0 | 0 |
| `@testing-library/user-event` | 14.6.7 | 3 | 293 | 2 | 0 |
| `multer` | 2.4.0 | 0 | 21 | 3 | 0 |
| `zustand` | 5.0.15 | 0 | 18 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `cors` | 2.8.6 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 1 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **4,585** | **107** | **337** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 24 | 16 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 259 | 9 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 16 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 89 | 75 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 3 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 3 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 3 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 3 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 3 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 3 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 3 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 3 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 17 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 11 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 102 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 31 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 386 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 281 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 448 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 281 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 20 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 212 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 94 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 212 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 94 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 212 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 94 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 97 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 212 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 94 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 59 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 24 | 1 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 25 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 8 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 25 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 48 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 48 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 3 | 22 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 33 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 22 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 327 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 64 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 12 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 23 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 189 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 39 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 60 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 532 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 9 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/core`, `@nestjs/swagger`, `express`, `graphql`, `mysql2`, `pg`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 63 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@electric-sql/pglite`, `@electric-sql/pglite-socket`, `@eslint/js`, `@fontsource/inter`, `@fontsource/jetbrains-mono`, `@modelcontextprotocol/sdk`, `@playwright/test`, `@testing-library/jest-dom`, `@types/cors`, `@types/dompurify`, `@types/express`, `@types/multer`, `@types/node`, `@types/pdf-parse`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/uuid`, `@types/ws`, `@vitest/coverage-v8`, `@vscode/tree-sitter-wasm`, `ajv`, `ajv-formats`, `autoprefixer`, `cheerio`, `clsx`, `concurrently`, `dompurify`, `electron`, `electron-builder`, `electron-log`, `electron-playwright-helpers`, `electron-updater`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `express-rate-limit`, `fuse.js`, `glob`, `globals`, `gray-matter`, `jsdom`, `madge`, `minimatch`, `node-fetch`, `open`, `pdf-parse`, `postcss`, `protobufjs`, `shiki`, `tsx`, `typescript`, `typescript-eslint`, `uuid`, `wait-on`, `web-tree-sitter`, `winston`, `winston-daily-rotate-file`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/claude-dev-suite/claude-dev-suite.git
cd claude-dev-suite
git checkout 522d40571fb34a2863f3bf92164e0f54046226e9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
