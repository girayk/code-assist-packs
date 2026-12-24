# ArtradePro/WhatsAppEezy

The scan reported no problems. 189 of the 861 checks stayed open.

| | |
|---|---|
| Project | [ArtradePro/WhatsAppEezy](https://github.com/ArtradePro/WhatsAppEezy), "WhatsAppEezy.com — Multi-Tenant WhatsApp Commerce, Gemini AI Catalog Studio & PayFast MoR Engine" |
| Commit | [`34b0131`](https://github.com/ArtradePro/WhatsAppEezy/tree/34b0131d699ab207c2b6453e244b895ee07fd6f0) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 243 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 861 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 295 | The code follows the rule |
| Open | 189 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 377 | The rule does not concern this place or the installed version |
| **Total** | **861** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ArtradePro__WhatsAppEezy.csv](ArtradePro__WhatsAppEezy.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 189 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **189** | |

<details>
<summary>All 189 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [src/services/delivery/distance-matrix.service.ts:30](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/delivery/distance-matrix.service.ts#L30) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-007` | [src/services/ai/openai-bridge.service.ts:220](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/ai/openai-bridge.service.ts#L220) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 3 | `AXIOS-007` | [src/services/ai/openai-bridge.service.ts:311](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/ai/openai-bridge.service.ts#L311) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 4 | `AXIOS-007` | [src/services/whatsapp/whatsapp-client.service.ts:721](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/whatsapp/whatsapp-client.service.ts#L721) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 5 | `AXIOS-009` | [src/services/delivery/distance-matrix.service.ts:30](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/delivery/distance-matrix.service.ts#L30) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 6 | `AXIOS-010` | [src/services/ai/openai-bridge.service.ts:220](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/ai/openai-bridge.service.ts#L220) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 7 | `AXIOS-010` | [src/services/ai/openai-bridge.service.ts:311](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/ai/openai-bridge.service.ts#L311) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 8 | `AXIOS-010` | [src/services/whatsapp/whatsapp-client.service.ts:721](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/whatsapp/whatsapp-client.service.ts#L721) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 9 | `AXIOS-012` | [src/services/delivery/distance-matrix.service.ts:30](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/delivery/distance-matrix.service.ts#L30) | Cannot verify axios#default.get validateStatus |
| 10 | `AXIOS-013` | [src/services/ai/openai-bridge.service.ts:220](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/ai/openai-bridge.service.ts#L220) | Cannot verify axios#default.post validateStatus |
| 11 | `AXIOS-013` | [src/services/ai/openai-bridge.service.ts:311](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/ai/openai-bridge.service.ts#L311) | Cannot verify axios#default.post validateStatus |
| 12 | `AXIOS-013` | [src/services/whatsapp/whatsapp-client.service.ts:721](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/whatsapp/whatsapp-client.service.ts#L721) | Cannot verify axios#default.post validateStatus |
| 13 | `BULLMQ-002` | [src/services/cron/eod-reconciliation.service.ts:32](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/cron/eod-reconciliation.service.ts#L32) | Unresolved argument of bullmq#Queue |
| 14 | `BULLMQ-002` | [src/services/queue/accounting-queue.worker.ts:32](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/accounting-queue.worker.ts#L32) | Unresolved argument of bullmq#Queue |
| 15 | `BULLMQ-002` | [src/services/queue/whatsapp-queue.worker.ts:35](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/whatsapp-queue.worker.ts#L35) | Unresolved argument of bullmq#Queue |
| 16 | `BULLMQ-003` | [src/services/cron/eod-reconciliation.service.ts:33](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/cron/eod-reconciliation.service.ts#L33) | Unresolved argument of bullmq#Worker |
| 17 | `BULLMQ-003` | [src/services/queue/accounting-queue.worker.ts:33](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/accounting-queue.worker.ts#L33) | Unresolved argument of bullmq#Worker |
| 18 | `BULLMQ-003` | [src/services/queue/whatsapp-queue.worker.ts:36](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/whatsapp-queue.worker.ts#L36) | Unresolved argument of bullmq#Worker |
| 19 | `BULLMQ-005` | [src/services/cron/eod-reconciliation.service.ts:206](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/cron/eod-reconciliation.service.ts#L206) | Cannot verify bullmq#Queue debounce |
| 20 | `BULLMQ-005` | [src/services/queue/accounting-queue.worker.ts:142](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/accounting-queue.worker.ts#L142) | Cannot verify bullmq#Queue debounce |
| 21 | `BULLMQ-005` | [src/services/queue/order-queue.worker.ts:205](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L205) | Cannot verify bullmq#Queue debounce |
| 22 | `BULLMQ-005` | [src/services/queue/whatsapp-queue.worker.ts:80](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/whatsapp-queue.worker.ts#L80) | Cannot verify bullmq#Queue debounce |
| 23 | `BULLMQ-006` | [src/services/cron/eod-reconciliation.service.ts:206](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/cron/eod-reconciliation.service.ts#L206) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 24 | `BULLMQ-006` | [src/services/queue/accounting-queue.worker.ts:142](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/accounting-queue.worker.ts#L142) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 25 | `BULLMQ-006` | [src/services/queue/order-queue.worker.ts:205](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L205) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 26 | `BULLMQ-006` | [src/services/queue/whatsapp-queue.worker.ts:80](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/whatsapp-queue.worker.ts#L80) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 27 | `BULLMQ-007` | [src/services/cron/eod-reconciliation.service.ts:206](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/cron/eod-reconciliation.service.ts#L206) | Cannot verify bullmq#Queue priority |
| 28 | `BULLMQ-007` | [src/services/queue/accounting-queue.worker.ts:142](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/accounting-queue.worker.ts#L142) | Cannot verify bullmq#Queue priority |
| 29 | `BULLMQ-007` | [src/services/queue/order-queue.worker.ts:205](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L205) | Cannot verify bullmq#Queue priority |
| 30 | `BULLMQ-007` | [src/services/queue/whatsapp-queue.worker.ts:80](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/whatsapp-queue.worker.ts#L80) | Cannot verify bullmq#Queue priority |
| 31 | `BULLMQ-008` | [src/services/cron/eod-reconciliation.service.ts:206](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/cron/eod-reconciliation.service.ts#L206) | Cannot verify bullmq#Queue repeat |
| 32 | `BULLMQ-008` | [src/services/queue/accounting-queue.worker.ts:142](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/accounting-queue.worker.ts#L142) | Cannot verify bullmq#Queue repeat |
| 33 | `BULLMQ-008` | [src/services/queue/order-queue.worker.ts:205](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L205) | Cannot verify bullmq#Queue repeat |
| 34 | `BULLMQ-008` | [src/services/queue/whatsapp-queue.worker.ts:80](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/whatsapp-queue.worker.ts#L80) | Cannot verify bullmq#Queue repeat |
| 35 | `BULLMQ-016` | [src/services/cron/eod-reconciliation.service.ts:206](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/cron/eod-reconciliation.service.ts#L206) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 36 | `BULLMQ-016` | [src/services/queue/accounting-queue.worker.ts:142](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/accounting-queue.worker.ts#L142) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 37 | `BULLMQ-016` | [src/services/queue/order-queue.worker.ts:205](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L205) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 38 | `BULLMQ-016` | [src/services/queue/whatsapp-queue.worker.ts:80](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/whatsapp-queue.worker.ts#L80) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 39 | `BULLMQ-017` | [src/services/cron/eod-reconciliation.service.ts:206](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/cron/eod-reconciliation.service.ts#L206) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 40 | `BULLMQ-017` | [src/services/queue/accounting-queue.worker.ts:142](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/accounting-queue.worker.ts#L142) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 41 | `BULLMQ-017` | [src/services/queue/order-queue.worker.ts:205](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L205) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 42 | `BULLMQ-017` | [src/services/queue/whatsapp-queue.worker.ts:80](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/whatsapp-queue.worker.ts#L80) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 43 | `EXPRESS-005` | [src/app.ts:83](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/app.ts#L83) | Unresolved condition argument of express#default |
| 44 | `EXPRESS-005` | [src/app.ts:171](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/app.ts#L171) | Unresolved condition argument of express#default |
| 45 | `EXPRESS-005` | [src/app.ts:172](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/app.ts#L172) | Unresolved condition argument of express#default |
| 46 | `EXPRESS-007` | [src/app.ts:92](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/app.ts#L92) | Unresolved argument of express#default |
| 47 | `EXPRESS-022` | [src/routes/ingest.routes.ts:13](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/routes/ingest.routes.ts#L13) | Unresolved argument of express#Router |
| 48 | `FASTIFY-014` | [src/fastify-app.ts:63](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L63) | Cannot verify fastify#default handlerTimeout |
| 49 | `FASTIFY-014` | [src/fastify-app.ts:92](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L92) | Cannot verify fastify#default handlerTimeout |
| 50 | `FASTIFY-014` | [src/fastify-app.ts:108](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L108) | Cannot verify fastify#default handlerTimeout |
| 51 | `FASTIFY-014` | [src/fastify-app.ts:117](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L117) | Cannot verify fastify#default handlerTimeout |
| 52 | `FASTIFY-014` | [src/fastify-app.ts:121](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L121) | Cannot verify fastify#default handlerTimeout |
| 53 | `FASTIFY-014` | [src/fastify-app.ts:126](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L126) | Cannot verify fastify#default handlerTimeout |
| 54 | `FASTIFY-014` | [src/fastify-app.ts:130](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L130) | Cannot verify fastify#default handlerTimeout |
| 55 | `FASTIFY-014` | [src/fastify-app.ts:135](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L135) | Cannot verify fastify#default handlerTimeout |
| 56 | `FASTIFY-014` | [src/fastify-app.ts:139](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L139) | Cannot verify fastify#default handlerTimeout |
| 57 | `FASTIFY-014` | [src/fastify-app.ts:144](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L144) | Cannot verify fastify#default handlerTimeout |
| 58 | `FASTIFY-014` | [src/fastify-app.ts:149](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L149) | Cannot verify fastify#default handlerTimeout |
| 59 | `FASTIFY-014` | [src/fastify-app.ts:154](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L154) | Cannot verify fastify#default handlerTimeout |
| 60 | `FASTIFY-014` | [src/fastify-app.ts:159](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L159) | Cannot verify fastify#default handlerTimeout |
| 61 | `FASTIFY-014` | [src/fastify-app.ts:195](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L195) | Cannot verify fastify#default handlerTimeout |
| 62 | `FASTIFY-014` | [src/fastify-app.ts:204](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L204) | Cannot verify fastify#default handlerTimeout |
| 63 | `FASTIFY-014` | [src/fastify-app.ts:214](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L214) | Cannot verify fastify#default handlerTimeout |
| 64 | `FASTIFY-014` | [src/fastify-app.ts:219](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L219) | Cannot verify fastify#default handlerTimeout |
| 65 | `FASTIFY-014` | [src/fastify-app.ts:223](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L223) | Cannot verify fastify#default handlerTimeout |
| 66 | `FASTIFY-014` | [src/fastify-app.ts:228](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L228) | Cannot verify fastify#default handlerTimeout |
| 67 | `FASTIFY-014` | [src/fastify-app.ts:232](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L232) | Cannot verify fastify#default handlerTimeout |
| 68 | `FASTIFY-014` | [src/fastify-app.ts:237](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L237) | Cannot verify fastify#default handlerTimeout |
| 69 | `FASTIFY-014` | [src/fastify-app.ts:241](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L241) | Cannot verify fastify#default handlerTimeout |
| 70 | `FASTIFY-014` | [src/fastify-app.ts:245](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L245) | Cannot verify fastify#default handlerTimeout |
| 71 | `FASTIFY-014` | [src/fastify-app.ts:249](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L249) | Cannot verify fastify#default handlerTimeout |
| 72 | `FASTIFY-014` | [src/fastify-app.ts:253](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L253) | Cannot verify fastify#default handlerTimeout |
| 73 | `FASTIFY-014` | [src/fastify-app.ts:258](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L258) | Cannot verify fastify#default handlerTimeout |
| 74 | `FASTIFY-014` | [src/fastify-app.ts:262](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L262) | Cannot verify fastify#default handlerTimeout |
| 75 | `FASTIFY-014` | [src/fastify-app.ts:266](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L266) | Cannot verify fastify#default handlerTimeout |
| 76 | `FASTIFY-014` | [src/fastify-app.ts:270](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L270) | Cannot verify fastify#default handlerTimeout |
| 77 | `FASTIFY-014` | [src/fastify-app.ts:274](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L274) | Cannot verify fastify#default handlerTimeout |
| 78 | `FASTIFY-014` | [src/fastify-app.ts:278](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L278) | Cannot verify fastify#default handlerTimeout |
| 79 | `FASTIFY-014` | [src/fastify-app.ts:283](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L283) | Cannot verify fastify#default handlerTimeout |
| 80 | `FASTIFY-014` | [src/fastify-app.ts:287](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L287) | Cannot verify fastify#default handlerTimeout |
| 81 | `FASTIFY-014` | [src/fastify-app.ts:291](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L291) | Cannot verify fastify#default handlerTimeout |
| 82 | `FASTIFY-014` | [src/fastify-app.ts:296](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L296) | Cannot verify fastify#default handlerTimeout |
| 83 | `FASTIFY-014` | [src/fastify-app.ts:300](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L300) | Cannot verify fastify#default handlerTimeout |
| 84 | `FASTIFY-014` | [src/fastify-app.ts:304](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L304) | Cannot verify fastify#default handlerTimeout |
| 85 | `FASTIFY-014` | [src/fastify-app.ts:308](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L308) | Cannot verify fastify#default handlerTimeout |
| 86 | `FASTIFY-014` | [src/fastify-app.ts:312](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L312) | Cannot verify fastify#default handlerTimeout |
| 87 | `FASTIFY-014` | [src/fastify-app.ts:316](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L316) | Cannot verify fastify#default handlerTimeout |
| 88 | `FASTIFY-014` | [src/fastify-app.ts:321](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L321) | Cannot verify fastify#default handlerTimeout |
| 89 | `FASTIFY-014` | [src/fastify-app.ts:325](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L325) | Cannot verify fastify#default handlerTimeout |
| 90 | `FASTIFY-014` | [src/fastify-app.ts:329](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L329) | Cannot verify fastify#default handlerTimeout |
| 91 | `FASTIFY-014` | [src/fastify-app.ts:334](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L334) | Cannot verify fastify#default handlerTimeout |
| 92 | `FASTIFY-014` | [src/fastify-app.ts:338](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L338) | Cannot verify fastify#default handlerTimeout |
| 93 | `FASTIFY-014` | [src/fastify-app.ts:342](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L342) | Cannot verify fastify#default handlerTimeout |
| 94 | `FASTIFY-014` | [src/fastify-app.ts:346](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L346) | Cannot verify fastify#default handlerTimeout |
| 95 | `FASTIFY-014` | [src/fastify-app.ts:351](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L351) | Cannot verify fastify#default handlerTimeout |
| 96 | `FASTIFY-014` | [src/fastify-app.ts:361](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L361) | Cannot verify fastify#default handlerTimeout |
| 97 | `FASTIFY-016` | [src/fastify-app.ts:63](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L63) | Cannot verify fastify#default bodyLimit |
| 98 | `FASTIFY-016` | [src/fastify-app.ts:92](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L92) | Cannot verify fastify#default bodyLimit |
| 99 | `FASTIFY-016` | [src/fastify-app.ts:108](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L108) | Cannot verify fastify#default bodyLimit |
| 100 | `FASTIFY-016` | [src/fastify-app.ts:117](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L117) | Cannot verify fastify#default bodyLimit |
| 101 | `FASTIFY-016` | [src/fastify-app.ts:121](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L121) | Cannot verify fastify#default bodyLimit |
| 102 | `FASTIFY-016` | [src/fastify-app.ts:126](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L126) | Cannot verify fastify#default bodyLimit |
| 103 | `FASTIFY-016` | [src/fastify-app.ts:130](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L130) | Cannot verify fastify#default bodyLimit |
| 104 | `FASTIFY-016` | [src/fastify-app.ts:135](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L135) | Cannot verify fastify#default bodyLimit |
| 105 | `FASTIFY-016` | [src/fastify-app.ts:139](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L139) | Cannot verify fastify#default bodyLimit |
| 106 | `FASTIFY-016` | [src/fastify-app.ts:144](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L144) | Cannot verify fastify#default bodyLimit |
| 107 | `FASTIFY-016` | [src/fastify-app.ts:149](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L149) | Cannot verify fastify#default bodyLimit |
| 108 | `FASTIFY-016` | [src/fastify-app.ts:154](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L154) | Cannot verify fastify#default bodyLimit |
| 109 | `FASTIFY-016` | [src/fastify-app.ts:159](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L159) | Cannot verify fastify#default bodyLimit |
| 110 | `FASTIFY-016` | [src/fastify-app.ts:195](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L195) | Cannot verify fastify#default bodyLimit |
| 111 | `FASTIFY-016` | [src/fastify-app.ts:204](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L204) | Cannot verify fastify#default bodyLimit |
| 112 | `FASTIFY-016` | [src/fastify-app.ts:214](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L214) | Cannot verify fastify#default bodyLimit |
| 113 | `FASTIFY-016` | [src/fastify-app.ts:219](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L219) | Cannot verify fastify#default bodyLimit |
| 114 | `FASTIFY-016` | [src/fastify-app.ts:223](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L223) | Cannot verify fastify#default bodyLimit |
| 115 | `FASTIFY-016` | [src/fastify-app.ts:228](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L228) | Cannot verify fastify#default bodyLimit |
| 116 | `FASTIFY-016` | [src/fastify-app.ts:232](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L232) | Cannot verify fastify#default bodyLimit |
| 117 | `FASTIFY-016` | [src/fastify-app.ts:237](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L237) | Cannot verify fastify#default bodyLimit |
| 118 | `FASTIFY-016` | [src/fastify-app.ts:241](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L241) | Cannot verify fastify#default bodyLimit |
| 119 | `FASTIFY-016` | [src/fastify-app.ts:245](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L245) | Cannot verify fastify#default bodyLimit |
| 120 | `FASTIFY-016` | [src/fastify-app.ts:249](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L249) | Cannot verify fastify#default bodyLimit |
| 121 | `FASTIFY-016` | [src/fastify-app.ts:253](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L253) | Cannot verify fastify#default bodyLimit |
| 122 | `FASTIFY-016` | [src/fastify-app.ts:258](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L258) | Cannot verify fastify#default bodyLimit |
| 123 | `FASTIFY-016` | [src/fastify-app.ts:262](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L262) | Cannot verify fastify#default bodyLimit |
| 124 | `FASTIFY-016` | [src/fastify-app.ts:266](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L266) | Cannot verify fastify#default bodyLimit |
| 125 | `FASTIFY-016` | [src/fastify-app.ts:270](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L270) | Cannot verify fastify#default bodyLimit |
| 126 | `FASTIFY-016` | [src/fastify-app.ts:274](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L274) | Cannot verify fastify#default bodyLimit |
| 127 | `FASTIFY-016` | [src/fastify-app.ts:278](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L278) | Cannot verify fastify#default bodyLimit |
| 128 | `FASTIFY-016` | [src/fastify-app.ts:283](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L283) | Cannot verify fastify#default bodyLimit |
| 129 | `FASTIFY-016` | [src/fastify-app.ts:287](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L287) | Cannot verify fastify#default bodyLimit |
| 130 | `FASTIFY-016` | [src/fastify-app.ts:291](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L291) | Cannot verify fastify#default bodyLimit |
| 131 | `FASTIFY-016` | [src/fastify-app.ts:296](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L296) | Cannot verify fastify#default bodyLimit |
| 132 | `FASTIFY-016` | [src/fastify-app.ts:300](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L300) | Cannot verify fastify#default bodyLimit |
| 133 | `FASTIFY-016` | [src/fastify-app.ts:304](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L304) | Cannot verify fastify#default bodyLimit |
| 134 | `FASTIFY-016` | [src/fastify-app.ts:308](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L308) | Cannot verify fastify#default bodyLimit |
| 135 | `FASTIFY-016` | [src/fastify-app.ts:312](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L312) | Cannot verify fastify#default bodyLimit |
| 136 | `FASTIFY-016` | [src/fastify-app.ts:316](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L316) | Cannot verify fastify#default bodyLimit |
| 137 | `FASTIFY-016` | [src/fastify-app.ts:321](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L321) | Cannot verify fastify#default bodyLimit |
| 138 | `FASTIFY-016` | [src/fastify-app.ts:325](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L325) | Cannot verify fastify#default bodyLimit |
| 139 | `FASTIFY-016` | [src/fastify-app.ts:329](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L329) | Cannot verify fastify#default bodyLimit |
| 140 | `FASTIFY-016` | [src/fastify-app.ts:334](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L334) | Cannot verify fastify#default bodyLimit |
| 141 | `FASTIFY-016` | [src/fastify-app.ts:338](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L338) | Cannot verify fastify#default bodyLimit |
| 142 | `FASTIFY-016` | [src/fastify-app.ts:342](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L342) | Cannot verify fastify#default bodyLimit |
| 143 | `FASTIFY-016` | [src/fastify-app.ts:346](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L346) | Cannot verify fastify#default bodyLimit |
| 144 | `FASTIFY-016` | [src/fastify-app.ts:351](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L351) | Cannot verify fastify#default bodyLimit |
| 145 | `FASTIFY-016` | [src/fastify-app.ts:361](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L361) | Cannot verify fastify#default bodyLimit |
| 146 | `FASTIFY-021` | [src/fastify-app.ts:63](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L63) | Cannot verify fastify#default schema.body |
| 147 | `FASTIFY-021` | [src/fastify-app.ts:92](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L92) | Cannot verify fastify#default schema.body |
| 148 | `FASTIFY-021` | [src/fastify-app.ts:117](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L117) | Cannot verify fastify#default schema.body |
| 149 | `FASTIFY-021` | [src/fastify-app.ts:126](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L126) | Cannot verify fastify#default schema.body |
| 150 | `FASTIFY-021` | [src/fastify-app.ts:135](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L135) | Cannot verify fastify#default schema.body |
| 151 | `FASTIFY-021` | [src/fastify-app.ts:159](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L159) | Cannot verify fastify#default schema.body |
| 152 | `FASTIFY-021` | [src/fastify-app.ts:195](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L195) | Cannot verify fastify#default schema.body |
| 153 | `FASTIFY-021` | [src/fastify-app.ts:204](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L204) | Cannot verify fastify#default schema.body |
| 154 | `FASTIFY-021` | [src/fastify-app.ts:214](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L214) | Cannot verify fastify#default schema.body |
| 155 | `FASTIFY-021` | [src/fastify-app.ts:219](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L219) | Cannot verify fastify#default schema.body |
| 156 | `FASTIFY-021` | [src/fastify-app.ts:223](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L223) | Cannot verify fastify#default schema.body |
| 157 | `FASTIFY-021` | [src/fastify-app.ts:228](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L228) | Cannot verify fastify#default schema.body |
| 158 | `FASTIFY-021` | [src/fastify-app.ts:232](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L232) | Cannot verify fastify#default schema.body |
| 159 | `FASTIFY-021` | [src/fastify-app.ts:245](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L245) | Cannot verify fastify#default schema.body |
| 160 | `FASTIFY-021` | [src/fastify-app.ts:249](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L249) | Cannot verify fastify#default schema.body |
| 161 | `FASTIFY-021` | [src/fastify-app.ts:253](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L253) | Cannot verify fastify#default schema.body |
| 162 | `FASTIFY-021` | [src/fastify-app.ts:274](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L274) | Cannot verify fastify#default schema.body |
| 163 | `FASTIFY-021` | [src/fastify-app.ts:278](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L278) | Cannot verify fastify#default schema.body |
| 164 | `FASTIFY-021` | [src/fastify-app.ts:283](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L283) | Cannot verify fastify#default schema.body |
| 165 | `FASTIFY-021` | [src/fastify-app.ts:312](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L312) | Cannot verify fastify#default schema.body |
| 166 | `FASTIFY-021` | [src/fastify-app.ts:316](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L316) | Cannot verify fastify#default schema.body |
| 167 | `FASTIFY-021` | [src/fastify-app.ts:321](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L321) | Cannot verify fastify#default schema.body |
| 168 | `FASTIFY-021` | [src/fastify-app.ts:334](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L334) | Cannot verify fastify#default schema.body |
| 169 | `FASTIFY-021` | [src/fastify-app.ts:351](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L351) | Cannot verify fastify#default schema.body |
| 170 | `FASTIFY-021` | [src/fastify-app.ts:361](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/fastify-app.ts#L361) | Cannot verify fastify#default schema.body |
| 171 | `IOREDIS-009` | [src/services/queue/order-queue.worker.ts:56](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L56) | Cannot verify ioredis#default protocol |
| 172 | `IOREDIS-010` | [src/services/queue/order-queue.worker.ts:56](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L56) | Cannot verify ioredis#default sentinels |
| 173 | `IOREDIS-016` | [src/services/queue/order-queue.worker.ts:56](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L56) | Cannot verify ioredis#default retryStrategy |
| 174 | `IOREDIS-017` | [src/services/queue/order-queue.worker.ts:56](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L56) | Cannot verify ioredis#default maxRetriesPerRequest |
| 175 | `IOREDIS-019` | [src/services/queue/order-queue.worker.ts:56](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/services/queue/order-queue.worker.ts#L56) | Cannot verify ioredis#default himportFieldsets |
| 176 | `MULTER-004` | [src/middleware/upload.middleware.ts:15](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/middleware/upload.middleware.ts#L15) | Cannot verify multer#default limits.fileSize |
| 177 | `MULTER-009` | [src/middleware/upload.middleware.ts:15](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/middleware/upload.middleware.ts#L15) | Cannot verify multer#default fileFilter |
| 178 | `PG-002` | [src/database/db.ts:145](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L145) | Unresolved argument of pg#Pool |
| 179 | `PG-002` | [src/database/db.ts:257](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L257) | Unresolved argument of pg#Pool |
| 180 | `PG-005` | [src/database/db.ts:145](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L145) | Unresolved argument of pg#Pool |
| 181 | `PG-005` | [src/database/db.ts:257](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L257) | Unresolved argument of pg#Pool |
| 182 | `PG-006` | [src/database/db.ts:145](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L145) | Unresolved argument of pg#Pool |
| 183 | `PG-006` | [src/database/db.ts:257](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L257) | Unresolved argument of pg#Pool |
| 184 | `PG-008` | [src/database/db.ts:145](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L145) | Cannot verify pg#Pool text |
| 185 | `PG-008` | [src/database/db.ts:257](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L257) | Cannot verify pg#Pool text |
| 186 | `PG-010` | [src/database/db.ts:145](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L145) | Unresolved argument of pg#Pool |
| 187 | `PG-010` | [src/database/db.ts:257](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L257) | Unresolved argument of pg#Pool |
| 188 | `PG-019` | [src/database/db.ts:145](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L145) | Unresolved argument of pg#Pool |
| 189 | `PG-019` | [src/database/db.ts:257](https://github.com/ArtradePro/WhatsAppEezy/blob/34b0131d699ab207c2b6453e244b895ee07fd6f0/src/database/db.ts#L257) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.5 | 0 | 6 | 123 | 99 |
| `next` | 14.2.35 | 0 | 0 | 0 | 224 |
| `axios` | 1.20.0 | 0 | 56 | 12 | 24 |
| `express` | 5.2.1 | 0 | 82 | 5 | 1 |
| `vitest` | 5.0.2 | 0 | 84 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 59 | 0 | 0 |
| `bullmq` | 6.3.9 | 0 | 2 | 30 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 12 | 6 |
| `react` | 18.3.1 | 0 | 0 | 0 | 14 |
| `multer` | 2.4.0 | 0 | 6 | 2 | 0 |
| `@anthropic-ai/sdk` | 0.129.0 | 0 | 0 | 0 | 6 |
| `ioredis` | 6.0.0 | 0 | 0 | 5 | 1 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `@supabase/supabase-js` | 2.117.2 | 0 | 0 | 0 | 0 |
| `openai` | 7.23.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **295** | **189** | **377** |

<details>
<summary>Results by rule (97 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 23 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 12 | 3 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 1 | 4 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 11 | 3 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 7 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 3 | 12 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 3 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 3 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 4 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 4 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 4 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 7 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 68 | 1 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 49 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 49 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 49 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 49 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 25 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 49 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 0 | 14 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 49 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 14 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 0 | 7 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 0 | 5 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 0 | 9 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 9 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 0 | 7 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 0 | 21 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 9 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 2 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 2 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 2 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 2 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 6 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 7 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 52 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 32 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 51 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.129.0 (rules cover 1.x), `next` 14.2.35 (rules cover 16.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `@supabase/supabase-js`, `openai` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cors`, `@fastify/formbody`, `@supabase/ssr`, `@types/cors`, `@types/express`, `@types/multer`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/uuid`, `autoprefixer`, `cloudinary`, `clsx`, `dotenv`, `lucide-react`, `postcss`, `sharp`, `tailwind-merge`, `tsx`, `typescript`, `uuid`, `xero-node`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ArtradePro/WhatsAppEezy.git
cd WhatsAppEezy
git checkout 34b0131d699ab207c2b6453e244b895ee07fd6f0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
