# Shakeelkhan8/fintech-reconciliation-platform

The scan reported no problems. 93 of the 690 checks stayed open.

| | |
|---|---|
| Project | [Shakeelkhan8/fintech-reconciliation-platform](https://github.com/Shakeelkhan8/fintech-reconciliation-platform) |
| Commit | [`965a62a`](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/tree/965a62a0db00d3465e2a17895ea512ab9f98a513) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 118 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 690 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 593 | The code follows the rule |
| Open | 93 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **690** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Shakeelkhan8__fintech-reconciliation-platform.csv](Shakeelkhan8__fintech-reconciliation-platform.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 43 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 22 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **93** | |

<details>
<summary>All 93 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [test/e2e/webhooks.e2e-spec.ts:96](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/test/e2e/webhooks.e2e-spec.ts#L96) | Unresolved argument of bullmq#Queue |
| 2 | `NEST-ASYNC-CONTEXT-001` | [src/core/logging.ts:116](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/logging.ts#L116) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-ASYNC-CONTEXT-001` | [src/core/logging.ts:122](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/logging.ts#L122) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 4 | `NEST-DI-006` | [src/core/health.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/health.ts#L29) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/desk/desk.processor.ts:18](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/desk/desk.processor.ts#L18) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/ingestion/ingestion.processor.ts:27](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.processor.ts#L27) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/ingestion/ingestion.service.ts:24](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.service.ts#L24) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/matching/match-trigger.service.ts:9](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match-trigger.service.ts#L9) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/matching/match-trigger.service.ts:9](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match-trigger.service.ts#L9) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/matching/match.processor.ts:19](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match.processor.ts#L19) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/webhooks/webhooks.processor.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.processor.ts#L29) | Unsupported or implicit key |
| 12 | `NEST-DI-009` | [src/core/health.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/health.ts#L29) | Unsupported or implicit key |
| 13 | `NEST-DI-009` | [src/desk/desk.processor.ts:18](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/desk/desk.processor.ts#L18) | Unsupported or implicit key |
| 14 | `NEST-DI-009` | [src/ingestion/ingestion.processor.ts:27](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.processor.ts#L27) | Unsupported or implicit key |
| 15 | `NEST-DI-009` | [src/ingestion/ingestion.service.ts:24](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.service.ts#L24) | Unsupported or implicit key |
| 16 | `NEST-DI-009` | [src/matching/match-trigger.service.ts:9](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match-trigger.service.ts#L9) | Unsupported or implicit key |
| 17 | `NEST-DI-009` | [src/matching/match-trigger.service.ts:9](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match-trigger.service.ts#L9) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [src/matching/match.processor.ts:19](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match.processor.ts#L19) | Unsupported or implicit key |
| 19 | `NEST-DI-009` | [src/webhooks/webhooks.processor.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.processor.ts#L29) | Unsupported or implicit key |
| 20 | `NEST-INT-001` | [src/expected-payments/expected-payments.controller.ts:96](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/expected-payments/expected-payments.controller.ts#L96) | Unresolved callable member intercept |
| 21 | `NEST-INT-001` | [src/ingestion/ingestion.controller.ts:30](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.controller.ts#L30) | Unresolved callable member intercept |
| 22 | `NEST-MOD-001` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/core/health.ts:56](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/health.ts#L56) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/desk/desk.module.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/desk/desk.module.ts#L29) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/ingestion/ingestion.module.ts:16](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L16) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/ingestion/ingestion.module.ts:17](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L17) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/ingestion/ingestion.module.ts:34](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L34) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/matching/matching.module.ts:21](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L21) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/webhooks/webhooks.module.ts:10](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.module.ts#L10) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/core/health.ts:56](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/health.ts#L56) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/desk/desk.module.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/desk/desk.module.ts#L29) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/ingestion/ingestion.module.ts:16](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L16) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/ingestion/ingestion.module.ts:17](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L17) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [src/ingestion/ingestion.module.ts:34](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L34) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/matching/matching.module.ts:21](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L21) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/webhooks/webhooks.module.ts:10](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.module.ts#L10) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/core/health.ts:56](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/health.ts#L56) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/desk/desk.module.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/desk/desk.module.ts#L29) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [src/ingestion/ingestion.module.ts:16](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L16) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/ingestion/ingestion.module.ts:17](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L17) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/ingestion/ingestion.module.ts:34](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L34) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/matching/matching.module.ts:21](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L21) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/webhooks/webhooks.module.ts:10](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.module.ts#L10) | Unresolved import marker |
| 55 | `NEST-MOD-004` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved collection entry |
| 56 | `NEST-MOD-004` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved collection entry |
| 57 | `NEST-MOD-004` | [src/core/health.ts:56](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/health.ts#L56) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [src/desk/desk.module.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/desk/desk.module.ts#L29) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/ingestion/ingestion.module.ts:16](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L16) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/ingestion/ingestion.module.ts:17](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L17) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [src/ingestion/ingestion.module.ts:34](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L34) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/matching/matching.module.ts:21](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L21) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/webhooks/webhooks.module.ts:10](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.module.ts#L10) | Unresolved collection entry |
| 66 | `NEST-MOD-005` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [src/core/core.module.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/core.module.ts#L11) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [src/core/health.ts:56](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/health.ts#L56) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [src/desk/desk.module.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/desk/desk.module.ts#L29) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/ingestion/ingestion.module.ts:16](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L16) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/ingestion/ingestion.module.ts:17](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L17) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/ingestion/ingestion.module.ts:34](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.module.ts#L34) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/matching/matching.module.ts:13](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L13) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [src/matching/matching.module.ts:21](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/matching.module.ts#L21) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [src/webhooks/webhooks.module.ts:10](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.module.ts#L10) | Unresolved collection entry |
| 77 | `NEST-QUEUE-001` | [src/ingestion/ingestion.processor.ts:19](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.processor.ts#L19) | Unresolved participant shape |
| 78 | `NEST-QUEUE-001` | [src/matching/match.processor.ts:11](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match.processor.ts#L11) | Unresolved participant shape |
| 79 | `NEST-QUEUE-001` | [src/webhooks/webhooks.processor.ts:21](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.processor.ts#L21) | Unresolved participant shape |
| 80 | `NEST-QUEUE-004` | [src/core/health.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/health.ts#L29) | Unproven registration of "ingestion" in HealthController |
| 81 | `NEST-QUEUE-004` | [src/desk/desk.processor.ts:18](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/desk/desk.processor.ts#L18) | Unproven registration of "desk" in DeskProcessor |
| 82 | `NEST-QUEUE-004` | [src/ingestion/ingestion.processor.ts:27](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.processor.ts#L27) | Unproven registration of "ingestion" in IngestionProcessor |
| 83 | `NEST-QUEUE-004` | [src/ingestion/ingestion.service.ts:24](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/ingestion/ingestion.service.ts#L24) | Unproven registration of "ingestion" in IngestionService |
| 84 | `NEST-QUEUE-004` | [src/matching/match-trigger.service.ts:9](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match-trigger.service.ts#L9) | Unproven registration of "matching" in MatchTrigger |
| 85 | `NEST-QUEUE-004` | [src/matching/match.processor.ts:19](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/matching/match.processor.ts#L19) | Unproven registration of "matching" in MatchProcessor |
| 86 | `NEST-QUEUE-004` | [src/webhooks/webhooks.processor.ts:29](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/webhooks/webhooks.processor.ts#L29) | Unproven registration of "webhooks" in WebhooksProcessor |
| 87 | `PG-011` | [test/e2e/ledger-invariants.e2e-spec.ts:16](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/test/e2e/ledger-invariants.e2e-spec.ts#L16) | Cannot verify pg#default.Client sslnegotiation |
| 88 | `PINO-003` | [src/core/logging.ts:25](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/src/core/logging.ts#L25) | Cannot verify pino#pino transport |
| 89 | `SUPERTEST-001` | [test/unit/logging.spec.ts:77](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/test/unit/logging.spec.ts#L77) | Unresolved argument of supertest#default |
| 90 | `SUPERTEST-001` | [test/unit/logging.spec.ts:81](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/test/unit/logging.spec.ts#L81) | Unresolved argument of supertest#default |
| 91 | `SUPERTEST-007` | [test/e2e/ingestion.e2e-spec.ts:477](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/test/e2e/ingestion.e2e-spec.ts#L477) | Unresolved argument of supertest#default |
| 92 | `SUPERTEST-007` | [test/unit/logging.spec.ts:77](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/test/unit/logging.spec.ts#L77) | Unresolved argument of supertest#default |
| 93 | `SUPERTEST-007` | [test/unit/logging.spec.ts:81](https://github.com/Shakeelkhan8/fintech-reconciliation-platform/blob/965a62a0db00d3465e2a17895ea512ab9f98a513/test/unit/logging.spec.ts#L81) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.4.2 | 0 | 313 | 75 | 0 |
| `supertest` | 7.3.2 | 0 | 184 | 5 | 0 |
| `zod` | 4.6.7 | 0 | 54 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 25 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.1 | 0 | 5 | 10 | 0 |
| `pino` | 10.4.0 | 0 | 4 | 1 | 2 |
| `bullmq` | 6.7.5 | 0 | 2 | 1 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 1 | 1 |
| `@nestjs/testing` | 12.4.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.12 | 0 | 1 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **593** | **93** | **4** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 2 | 2 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 9 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 51 | 8 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 51 | 8 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 8 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 2 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 27 | 11 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 27 | 11 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 27 | 11 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 27 | 11 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 27 | 11 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 25 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 14 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 3 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 7 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 4 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 1 | 0 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`PRISMA-005`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-010`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 3 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 3 | 0 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 3 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 3 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 3 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 3 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 32 | 2 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 107 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 44 | 3 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 16 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 21 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/resources`, `@opentelemetry/sdk-trace`, `@prisma/adapter-pg`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@types/express`, `@types/multer`, `@types/node`, `@types/pg`, `@types/supertest`, `@types/yauzl`, `bullmq-otel`, `csv-parse`, `exceljs`, `oxlint`, `oxlint-tsgolint`, `prettier`, `prisma`, `reflect-metadata`, `testcontainers`, `typescript`, `yauzl`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Shakeelkhan8/fintech-reconciliation-platform.git
cd fintech-reconciliation-platform
git checkout 965a62a0db00d3465e2a17895ea512ab9f98a513
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
