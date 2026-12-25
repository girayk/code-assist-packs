# borgdev/anant-renal

The scan reported no problems. 253 of the 1,800 checks stayed open.

| | |
|---|---|
| Project | [borgdev/anant-renal](https://github.com/borgdev/anant-renal), "Model-agnostic, hypergraph-native healthcare agent harness with production-grade access, policy, audit, temporal, and pack contracts." |
| Commit | [`e240736`](https://github.com/borgdev/anant-renal/tree/e24073636bac5a9b3ef773aa318b8cf411cf123e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 787 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,800 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 957 | The code follows the rule |
| Open | 253 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 590 | The rule does not concern this place or the installed version |
| **Total** | **1,800** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [borgdev__anant-renal.csv](borgdev__anant-renal.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 141 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 44 | It is added in a way that the source does not show completely. |
| The code may not run | 22 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 16 | It comes from other components or from a condition. |
| An export or result cannot be read | 15 | Another function builds it. |
| The call cannot be followed | 15 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **253** | |

<details>
<summary>All 253 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [src/server/bullmq-event-broker.ts:90](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-event-broker.ts#L90) | A condition decides whether bullmq#Queue runs |
| 2 | `BULLMQ-002` | [src/server/bullmq-job-bus.ts:67](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L67) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [src/server/bullmq-job-bus.ts:68](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L68) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-003` | [src/server/bullmq-event-broker.ts:112](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-event-broker.ts#L112) | Unresolved argument of bullmq#Worker |
| 5 | `BULLMQ-003` | [src/server/bullmq-job-bus.ts:101](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L101) | Unresolved argument of bullmq#Worker |
| 6 | `BULLMQ-004` | [src/server/bullmq-job-bus.ts:69](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L69) | Unresolved argument of bullmq#QueueEvents |
| 7 | `BULLMQ-005` | [src/server/bullmq-job-bus.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L83) | Cannot verify bullmq#Queue debounce |
| 8 | `BULLMQ-005` | [src/server/bullmq-job-bus.ts:116](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L116) | Cannot verify bullmq#Queue debounce |
| 9 | `BULLMQ-006` | [src/server/bullmq-job-bus.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L83) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 10 | `BULLMQ-006` | [src/server/bullmq-job-bus.ts:116](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L116) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 11 | `BULLMQ-007` | [src/server/bullmq-job-bus.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L83) | Cannot verify bullmq#Queue priority |
| 12 | `BULLMQ-007` | [src/server/bullmq-job-bus.ts:116](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L116) | Cannot verify bullmq#Queue priority |
| 13 | `BULLMQ-008` | [src/server/bullmq-job-bus.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L83) | Cannot verify bullmq#Queue repeat |
| 14 | `BULLMQ-008` | [src/server/bullmq-job-bus.ts:116](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L116) | Cannot verify bullmq#Queue repeat |
| 15 | `BULLMQ-016` | [src/server/bullmq-job-bus.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L83) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 16 | `BULLMQ-016` | [src/server/bullmq-job-bus.ts:116](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L116) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 17 | `BULLMQ-017` | [src/server/bullmq-job-bus.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L83) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 18 | `BULLMQ-017` | [src/server/bullmq-job-bus.ts:116](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-job-bus.ts#L116) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 19 | `DRIZZLE-006` | [renal-swarm-intelligence/app/api/configuration/route.ts:60](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/configuration/route.ts#L60) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 20 | `DRIZZLE-006` | [renal-swarm-intelligence/app/api/configuration/route.ts:68](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/configuration/route.ts#L68) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 21 | `DRIZZLE-006` | [renal-swarm-intelligence/lib/runtime/engine.ts:240](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/runtime/engine.ts#L240) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 22 | `DRIZZLE-006` | [renal-swarm-intelligence/lib/runtime/engine.ts:270](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/runtime/engine.ts#L270) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 23 | `DRIZZLE-006` | [renal-swarm-intelligence/lib/runtime/engine.ts:285](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/runtime/engine.ts#L285) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 24 | `DRIZZLE-006` | [renal-swarm-intelligence/lib/server/onboarding.ts:531](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/server/onboarding.ts#L531) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 25 | `DRIZZLE-006` | [renal-swarm-intelligence/lib/server/onboarding.ts:571](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/server/onboarding.ts#L571) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 26 | `DRIZZLE-006` | [renal-swarm-intelligence/lib/server/onboarding.ts:682](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/server/onboarding.ts#L682) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 27 | `DRIZZLE-018` | [renal-swarm-intelligence/app/api/configuration/route.ts:47](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/configuration/route.ts#L47) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 28 | `DRIZZLE-018` | [renal-swarm-intelligence/app/api/configuration/route.ts:61](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/configuration/route.ts#L61) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 29 | `DRIZZLE-018` | [renal-swarm-intelligence/app/api/harness/route.ts:58](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/harness/route.ts#L58) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 30 | `DRIZZLE-018` | [renal-swarm-intelligence/app/api/harness/route.ts:78](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/harness/route.ts#L78) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 31 | `DRIZZLE-018` | [renal-swarm-intelligence/app/api/harness/route.ts:95](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/harness/route.ts#L95) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 32 | `DRIZZLE-018` | [renal-swarm-intelligence/app/api/runtime/outbox/route.ts:60](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/outbox/route.ts#L60) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 33 | `DRIZZLE-018` | [renal-swarm-intelligence/lib/server/onboarding.ts:487](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/server/onboarding.ts#L487) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 34 | `DRIZZLE-018` | [renal-swarm-intelligence/lib/server/onboarding.ts:532](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/server/onboarding.ts#L532) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 35 | `DRIZZLE-018` | [renal-swarm-intelligence/lib/server/onboarding.ts:572](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/server/onboarding.ts#L572) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 36 | `DRIZZLE-022` | [renal-swarm-intelligence/lib/runtime/engine.ts:236](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/runtime/engine.ts#L236) | Cannot verify drizzle-orm/d1#drizzle set |
| 37 | `DRIZZLE-022` | [renal-swarm-intelligence/lib/server/onboarding.ts:304](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/lib/server/onboarding.ts#L304) | Cannot verify drizzle-orm/d1#drizzle set |
| 38 | `FASTIFY-013` | [src/server/app.ts:273](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L273) | A condition decides whether fastify#default runs |
| 39 | `FASTIFY-013` | [src/server/app.ts:613](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L613) | A condition decides whether fastify#default runs |
| 40 | `FASTIFY-013` | [src/server/app.ts:614](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L614) | A condition decides whether fastify#default runs |
| 41 | `FASTIFY-013` | [src/server/app.ts:627](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L627) | A condition decides whether fastify#default runs |
| 42 | `FASTIFY-014` | [src/server/app.ts:218](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L218) | Cannot verify fastify#default handlerTimeout |
| 43 | `FASTIFY-014` | [src/server/app.ts:232](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L232) | Cannot verify fastify#default handlerTimeout |
| 44 | `FASTIFY-014` | [src/server/app.ts:242](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L242) | Cannot verify fastify#default handlerTimeout |
| 45 | `FASTIFY-014` | [src/server/app.ts:245](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L245) | Cannot verify fastify#default handlerTimeout |
| 46 | `FASTIFY-014` | [src/server/app.ts:256](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L256) | Cannot verify fastify#default handlerTimeout |
| 47 | `FASTIFY-014` | [src/server/app.ts:273](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L273) | A condition decides whether fastify#default runs |
| 48 | `FASTIFY-014` | [src/server/app.ts:280](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L280) | Cannot verify fastify#default handlerTimeout |
| 49 | `FASTIFY-014` | [src/server/app.ts:290](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L290) | Cannot verify fastify#default handlerTimeout |
| 50 | `FASTIFY-014` | [src/server/app.ts:305](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L305) | Cannot verify fastify#default handlerTimeout |
| 51 | `FASTIFY-014` | [src/server/app.ts:613](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L613) | A condition decides whether fastify#default runs |
| 52 | `FASTIFY-014` | [src/server/app.ts:614](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L614) | A condition decides whether fastify#default runs |
| 53 | `FASTIFY-014` | [src/server/app.ts:627](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L627) | A condition decides whether fastify#default runs |
| 54 | `FASTIFY-015` | [src/server/app.ts:273](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L273) | A condition decides whether fastify#default runs |
| 55 | `FASTIFY-015` | [src/server/app.ts:613](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L613) | A condition decides whether fastify#default runs |
| 56 | `FASTIFY-015` | [src/server/app.ts:614](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L614) | A condition decides whether fastify#default runs |
| 57 | `FASTIFY-015` | [src/server/app.ts:627](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L627) | A condition decides whether fastify#default runs |
| 58 | `FASTIFY-016` | [src/server/app.ts:218](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L218) | Cannot verify fastify#default bodyLimit |
| 59 | `FASTIFY-016` | [src/server/app.ts:232](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L232) | Cannot verify fastify#default bodyLimit |
| 60 | `FASTIFY-016` | [src/server/app.ts:242](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L242) | Cannot verify fastify#default bodyLimit |
| 61 | `FASTIFY-016` | [src/server/app.ts:245](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L245) | Cannot verify fastify#default bodyLimit |
| 62 | `FASTIFY-016` | [src/server/app.ts:256](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L256) | Cannot verify fastify#default bodyLimit |
| 63 | `FASTIFY-016` | [src/server/app.ts:273](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L273) | A condition decides whether fastify#default runs |
| 64 | `FASTIFY-016` | [src/server/app.ts:280](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L280) | Cannot verify fastify#default bodyLimit |
| 65 | `FASTIFY-016` | [src/server/app.ts:290](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L290) | Cannot verify fastify#default bodyLimit |
| 66 | `FASTIFY-016` | [src/server/app.ts:305](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L305) | Cannot verify fastify#default bodyLimit |
| 67 | `FASTIFY-016` | [src/server/app.ts:613](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L613) | A condition decides whether fastify#default runs |
| 68 | `FASTIFY-016` | [src/server/app.ts:614](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L614) | A condition decides whether fastify#default runs |
| 69 | `FASTIFY-016` | [src/server/app.ts:627](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L627) | A condition decides whether fastify#default runs |
| 70 | `FASTIFY-021` | [src/server/app.ts:218](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L218) | Cannot verify fastify#default schema.body |
| 71 | `FASTIFY-021` | [src/server/app.ts:232](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L232) | Cannot verify fastify#default schema.body |
| 72 | `FASTIFY-021` | [src/server/app.ts:242](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L242) | Cannot verify fastify#default schema.body |
| 73 | `FASTIFY-021` | [src/server/app.ts:256](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L256) | Cannot verify fastify#default schema.body |
| 74 | `FASTIFY-021` | [src/server/app.ts:273](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L273) | A condition decides whether fastify#default runs |
| 75 | `FASTIFY-021` | [src/server/app.ts:290](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L290) | Cannot verify fastify#default schema.body |
| 76 | `FASTIFY-021` | [src/server/app.ts:613](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L613) | A condition decides whether fastify#default runs |
| 77 | `FASTIFY-021` | [src/server/app.ts:614](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L614) | A condition decides whether fastify#default runs |
| 78 | `FASTIFY-021` | [src/server/app.ts:627](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/app.ts#L627) | A condition decides whether fastify#default runs |
| 79 | `IOREDIS-009` | [src/server/bootstrap.ts:93](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bootstrap.ts#L93) | Cannot verify ioredis#Redis protocol |
| 80 | `IOREDIS-009` | [src/server/bullmq-event-broker.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-event-broker.ts#L83) | A condition decides whether ioredis#Redis runs |
| 81 | `IOREDIS-009` | [src/server/dev.ts:153](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/dev.ts#L153) | Cannot verify ioredis#Redis protocol |
| 82 | `IOREDIS-009` | [src/server/redis-streams-event-broker.ts:76](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/redis-streams-event-broker.ts#L76) | Cannot verify ioredis#Redis protocol |
| 83 | `IOREDIS-010` | [src/server/bootstrap.ts:93](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bootstrap.ts#L93) | Cannot verify ioredis#Redis sentinels |
| 84 | `IOREDIS-010` | [src/server/bullmq-event-broker.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-event-broker.ts#L83) | A condition decides whether ioredis#Redis runs |
| 85 | `IOREDIS-010` | [src/server/dev.ts:153](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/dev.ts#L153) | Cannot verify ioredis#Redis sentinels |
| 86 | `IOREDIS-010` | [src/server/redis-streams-event-broker.ts:76](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/redis-streams-event-broker.ts#L76) | Cannot verify ioredis#Redis sentinels |
| 87 | `IOREDIS-011` | [src/server/bullmq-event-broker.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-event-broker.ts#L83) | A condition decides whether ioredis#Redis runs |
| 88 | `IOREDIS-011` | [src/server/redis-streams-event-broker.ts:76](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/redis-streams-event-broker.ts#L76) | Cannot verify ioredis#Redis name |
| 89 | `IOREDIS-016` | [src/server/bootstrap.ts:93](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bootstrap.ts#L93) | Cannot verify ioredis#Redis retryStrategy |
| 90 | `IOREDIS-016` | [src/server/bullmq-event-broker.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-event-broker.ts#L83) | A condition decides whether ioredis#Redis runs |
| 91 | `IOREDIS-016` | [src/server/dev.ts:153](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/dev.ts#L153) | Cannot verify ioredis#Redis retryStrategy |
| 92 | `IOREDIS-016` | [src/server/redis-streams-event-broker.ts:76](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/redis-streams-event-broker.ts#L76) | Cannot verify ioredis#Redis retryStrategy |
| 93 | `IOREDIS-017` | [src/server/bootstrap.ts:93](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bootstrap.ts#L93) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 94 | `IOREDIS-017` | [src/server/bullmq-event-broker.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-event-broker.ts#L83) | A condition decides whether ioredis#Redis runs |
| 95 | `IOREDIS-017` | [src/server/dev.ts:153](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/dev.ts#L153) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 96 | `IOREDIS-017` | [src/server/redis-streams-event-broker.ts:76](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/redis-streams-event-broker.ts#L76) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 97 | `IOREDIS-019` | [src/server/bootstrap.ts:93](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bootstrap.ts#L93) | Cannot verify ioredis#Redis himportFieldsets |
| 98 | `IOREDIS-019` | [src/server/bullmq-event-broker.ts:83](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/bullmq-event-broker.ts#L83) | A condition decides whether ioredis#Redis runs |
| 99 | `IOREDIS-019` | [src/server/dev.ts:153](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/dev.ts#L153) | Cannot verify ioredis#Redis himportFieldsets |
| 100 | `IOREDIS-019` | [src/server/redis-streams-event-broker.ts:76](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/redis-streams-event-broker.ts#L76) | Cannot verify ioredis#Redis himportFieldsets |
| 101 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/admin-console.tsx:87](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/admin-console.tsx#L87) | Conditional module reachability |
| 102 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/agent-operations.tsx:60](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/agent-operations.tsx#L60) | Conditional module reachability |
| 103 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/assessment-intelligence.tsx:26](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/assessment-intelligence.tsx#L26) | Conditional module reachability |
| 104 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/assurance-center.tsx:33](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/assurance-center.tsx#L33) | Conditional module reachability |
| 105 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/cms-control.tsx:36](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/cms-control.tsx#L36) | Conditional module reachability |
| 106 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/configuration-studio.tsx:48](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/configuration-studio.tsx#L48) | Conditional module reachability |
| 107 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/executive-outcomes.tsx:43](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/executive-outcomes.tsx#L43) | Conditional module reachability |
| 108 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/facility-twin.tsx:35](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/facility-twin.tsx#L35) | Conditional module reachability |
| 109 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/intelligence-workspace.tsx:114](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/intelligence-workspace.tsx#L114) | Conditional module reachability |
| 110 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/patient-intelligence.tsx:30](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/patient-intelligence.tsx#L30) | Conditional module reachability |
| 111 | `NEXT-ACTION-001` | [renal-swarm-intelligence/app/components/swarm-control.tsx:108](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/swarm-control.tsx#L108) | Conditional module reachability |
| 112 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/admin-console.tsx:87](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/admin-console.tsx#L87) | Conditional module reachability |
| 113 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/agent-operations.tsx:60](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/agent-operations.tsx#L60) | Conditional module reachability |
| 114 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/assessment-intelligence.tsx:26](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/assessment-intelligence.tsx#L26) | Conditional module reachability |
| 115 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/assurance-center.tsx:33](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/assurance-center.tsx#L33) | Conditional module reachability |
| 116 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/cms-control.tsx:36](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/cms-control.tsx#L36) | Conditional module reachability |
| 117 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/configuration-studio.tsx:48](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/configuration-studio.tsx#L48) | Conditional module reachability |
| 118 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/executive-outcomes.tsx:43](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/executive-outcomes.tsx#L43) | Conditional module reachability |
| 119 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/facility-twin.tsx:35](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/facility-twin.tsx#L35) | Conditional module reachability |
| 120 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/intelligence-workspace.tsx:114](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/intelligence-workspace.tsx#L114) | Conditional module reachability |
| 121 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/patient-intelligence.tsx:30](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/patient-intelligence.tsx#L30) | Conditional module reachability |
| 122 | `NEXT-CACHE-001` | [renal-swarm-intelligence/app/components/swarm-control.tsx:108](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/components/swarm-control.tsx#L108) | Conditional module reachability |
| 123 | `NEXT-FETCH-001` | [ui/app/audit/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/audit/page.tsx#L1) | Unresolved nested view calls |
| 124 | `NEXT-FETCH-001` | [ui/app/cases/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/cases/page.tsx#L1) | Unresolved nested view calls |
| 125 | `NEXT-FETCH-001` | [ui/app/layout.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/layout.tsx#L1) | Unresolved nested view calls |
| 126 | `NEXT-FETCH-001` | [ui/app/measures/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/measures/page.tsx#L1) | Unresolved nested view calls |
| 127 | `NEXT-FETCH-001` | [ui/app/packs/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/packs/page.tsx#L1) | Unresolved nested view calls |
| 128 | `NEXT-FETCH-001` | [ui/app/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/page.tsx#L1) | Unresolved nested view calls |
| 129 | `NEXT-FETCH-001` | [ui/app/qapi/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/qapi/page.tsx#L1) | Unresolved nested view calls |
| 130 | `NEXT-FETCH-001` | [ui/app/replay/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/replay/page.tsx#L1) | Unresolved nested view calls |
| 131 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/configuration/route.ts:24](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/configuration/route.ts#L24) | Unresolved result flow for GET |
| 132 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/configuration/route.ts:35](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/configuration/route.ts#L35) | Unresolved result flow for POST |
| 133 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/harness/route.ts:27](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/harness/route.ts#L27) | Unresolved result flow for GET |
| 134 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/harness/route.ts:43](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/harness/route.ts#L43) | Unresolved result flow for POST |
| 135 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/knowledge/route.ts:15](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/knowledge/route.ts#L15) | Unresolved result flow for GET |
| 136 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/knowledge/route.ts:26](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/knowledge/route.ts#L26) | Unresolved result flow for POST |
| 137 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/runtime/outbox/route.ts:16](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/outbox/route.ts#L16) | Unresolved result flow for GET |
| 138 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/runtime/outbox/route.ts:38](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/outbox/route.ts#L38) | Unresolved result flow for POST |
| 139 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/runtime/route.ts:33](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/route.ts#L33) | Unresolved result flow for GET |
| 140 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/runtime/route.ts:43](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/route.ts#L43) | Unresolved result flow for POST |
| 141 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/v1/admin/route.ts:26](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/admin/route.ts#L26) | Unresolved result flow for GET |
| 142 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/v1/admin/route.ts:37](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/admin/route.ts#L37) | Unresolved result flow for POST |
| 143 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/v1/agents/route.ts:14](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/agents/route.ts#L14) | Unresolved result flow for GET |
| 144 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/v1/agents/route.ts:25](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/agents/route.ts#L25) | Unresolved result flow for POST |
| 145 | `NEXT-HANDLER-001` | [renal-swarm-intelligence/app/api/v1/work-items/route.ts:11](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/work-items/route.ts#L11) | Unresolved result flow for GET |
| 146 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/configuration/route.ts:24](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/configuration/route.ts#L24) | Unsupported invocation path |
| 147 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/configuration/route.ts:35](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/configuration/route.ts#L35) | Unsupported invocation path |
| 148 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/harness/route.ts:27](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/harness/route.ts#L27) | Unsupported invocation path |
| 149 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/harness/route.ts:43](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/harness/route.ts#L43) | Unsupported invocation path |
| 150 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/knowledge/route.ts:15](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/knowledge/route.ts#L15) | Unsupported invocation path |
| 151 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/knowledge/route.ts:26](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/knowledge/route.ts#L26) | Unsupported invocation path |
| 152 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/runtime/outbox/route.ts:16](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/outbox/route.ts#L16) | Unsupported invocation path |
| 153 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/runtime/outbox/route.ts:38](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/outbox/route.ts#L38) | Unsupported invocation path |
| 154 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/runtime/route.ts:33](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/route.ts#L33) | Unsupported invocation path |
| 155 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/runtime/route.ts:43](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/runtime/route.ts#L43) | Unsupported invocation path |
| 156 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/v1/admin/route.ts:26](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/admin/route.ts#L26) | Unsupported invocation path |
| 157 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/v1/admin/route.ts:37](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/admin/route.ts#L37) | Unsupported invocation path |
| 158 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/v1/agents/route.ts:14](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/agents/route.ts#L14) | Unsupported invocation path |
| 159 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/v1/agents/route.ts:25](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/agents/route.ts#L25) | Unsupported invocation path |
| 160 | `NEXT-ISR-001` | [renal-swarm-intelligence/app/api/v1/work-items/route.ts:11](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/renal-swarm-intelligence/app/api/v1/work-items/route.ts#L11) | Unsupported invocation path |
| 161 | `NEXT-LINK-001` | [ui/app/layout.tsx:65](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/layout.tsx#L65) | Cannot verify next/link#default href, as |
| 162 | `NEXT-RSC-001` | [ui/app/audit/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/audit/page.tsx#L1) | Unresolved nested view calls |
| 163 | `NEXT-RSC-001` | [ui/app/cases/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/cases/page.tsx#L1) | Unresolved nested view calls |
| 164 | `NEXT-RSC-001` | [ui/app/layout.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/layout.tsx#L1) | Unresolved nested view calls |
| 165 | `NEXT-RSC-001` | [ui/app/measures/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/measures/page.tsx#L1) | Unresolved nested view calls |
| 166 | `NEXT-RSC-001` | [ui/app/packs/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/packs/page.tsx#L1) | Unresolved nested view calls |
| 167 | `NEXT-RSC-001` | [ui/app/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/page.tsx#L1) | Unresolved nested view calls |
| 168 | `NEXT-RSC-001` | [ui/app/qapi/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/qapi/page.tsx#L1) | Unresolved nested view calls |
| 169 | `NEXT-RSC-001` | [ui/app/replay/page.tsx:1](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/ui/app/replay/page.tsx#L1) | Unresolved nested view calls |
| 170 | `PG-002` | [scripts/compare-sqlite-postgres.mjs:21](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/compare-sqlite-postgres.mjs#L21) | Unresolved argument of pg#default.Pool |
| 171 | `PG-002` | [src/server/postgres-bootstrap.ts:122](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L122) | Unresolved argument of pg#Pool |
| 172 | `PG-002` | [src/server/postgres-bootstrap.ts:137](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L137) | Unresolved argument of pg#Pool |
| 173 | `PG-002` | [src/server/postgres-event-store.ts:248](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L248) | Unresolved argument of pg#Pool |
| 174 | `PG-002` | [src/server/postgres-event-store.ts:271](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L271) | Unresolved argument of pg#Pool |
| 175 | `PG-002` | [src/server/postgres-event-store.ts:277](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L277) | Unresolved argument of pg#Pool |
| 176 | `PG-002` | [src/server/postgres-event-store.ts:299](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L299) | Unresolved argument of pg#Pool |
| 177 | `PG-002` | [src/server/postgres-event-store.ts:307](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L307) | Unresolved argument of pg#Pool |
| 178 | `PG-002` | [src/server/postgres-event-store.ts:317](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L317) | Unresolved argument of pg#Pool |
| 179 | `PG-002` | [src/server/postgres-event-store.ts:321](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L321) | Unresolved argument of pg#Pool |
| 180 | `PG-002` | [src/server/sql/sql-db.ts:170](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L170) | Unresolved argument of pg#Pool |
| 181 | `PG-002` | [src/server/sql/sql-db.ts:175](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L175) | Unresolved argument of pg#Pool |
| 182 | `PG-002` | [src/server/sql/sql-db.ts:182](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L182) | Unresolved argument of pg#Pool |
| 183 | `PG-005` | [scripts/compare-sqlite-postgres.mjs:21](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/compare-sqlite-postgres.mjs#L21) | Unresolved argument of pg#default.Pool |
| 184 | `PG-005` | [src/server/postgres-bootstrap.ts:122](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L122) | Unresolved argument of pg#Pool |
| 185 | `PG-005` | [src/server/postgres-bootstrap.ts:137](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L137) | Unresolved argument of pg#Pool |
| 186 | `PG-005` | [src/server/postgres-event-store.ts:248](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L248) | Unresolved argument of pg#Pool |
| 187 | `PG-005` | [src/server/postgres-event-store.ts:271](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L271) | Unresolved argument of pg#Pool |
| 188 | `PG-005` | [src/server/postgres-event-store.ts:277](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L277) | Unresolved argument of pg#Pool |
| 189 | `PG-005` | [src/server/postgres-event-store.ts:299](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L299) | Unresolved argument of pg#Pool |
| 190 | `PG-005` | [src/server/postgres-event-store.ts:307](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L307) | Unresolved argument of pg#Pool |
| 191 | `PG-005` | [src/server/postgres-event-store.ts:317](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L317) | Unresolved argument of pg#Pool |
| 192 | `PG-005` | [src/server/postgres-event-store.ts:321](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L321) | Unresolved argument of pg#Pool |
| 193 | `PG-005` | [src/server/sql/sql-db.ts:170](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L170) | Unresolved argument of pg#Pool |
| 194 | `PG-005` | [src/server/sql/sql-db.ts:175](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L175) | Unresolved argument of pg#Pool |
| 195 | `PG-005` | [src/server/sql/sql-db.ts:182](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L182) | Unresolved argument of pg#Pool |
| 196 | `PG-006` | [scripts/compare-sqlite-postgres.mjs:21](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/compare-sqlite-postgres.mjs#L21) | Unresolved argument of pg#default.Pool |
| 197 | `PG-006` | [scripts/migrate-sqlite-to-postgres.mjs:105](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/migrate-sqlite-to-postgres.mjs#L105) | Unresolved argument of pg#default.Pool |
| 198 | `PG-006` | [src/server/postgres-bootstrap.ts:98](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L98) | Unresolved argument of pg#Pool |
| 199 | `PG-006` | [src/server/postgres-bootstrap.ts:122](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L122) | Unresolved argument of pg#Pool |
| 200 | `PG-006` | [src/server/postgres-bootstrap.ts:137](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L137) | Unresolved argument of pg#Pool |
| 201 | `PG-006` | [src/server/postgres-event-store.ts:248](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L248) | Unresolved argument of pg#Pool |
| 202 | `PG-006` | [src/server/postgres-event-store.ts:271](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L271) | Unresolved argument of pg#Pool |
| 203 | `PG-006` | [src/server/postgres-event-store.ts:277](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L277) | Unresolved argument of pg#Pool |
| 204 | `PG-006` | [src/server/postgres-event-store.ts:299](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L299) | Unresolved argument of pg#Pool |
| 205 | `PG-006` | [src/server/postgres-event-store.ts:307](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L307) | Unresolved argument of pg#Pool |
| 206 | `PG-006` | [src/server/postgres-event-store.ts:317](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L317) | Unresolved argument of pg#Pool |
| 207 | `PG-006` | [src/server/postgres-event-store.ts:321](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L321) | Unresolved argument of pg#Pool |
| 208 | `PG-006` | [src/server/sql/sql-db.ts:170](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L170) | Unresolved argument of pg#Pool |
| 209 | `PG-006` | [src/server/sql/sql-db.ts:175](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L175) | Unresolved argument of pg#Pool |
| 210 | `PG-006` | [src/server/sql/sql-db.ts:182](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L182) | Unresolved argument of pg#Pool |
| 211 | `PG-008` | [scripts/compare-sqlite-postgres.mjs:21](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/compare-sqlite-postgres.mjs#L21) | Cannot verify pg#default.Pool text |
| 212 | `PG-008` | [scripts/migrate-sqlite-to-postgres.mjs:105](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/migrate-sqlite-to-postgres.mjs#L105) | Cannot verify pg#default.Pool text |
| 213 | `PG-008` | [src/server/postgres-bootstrap.ts:98](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L98) | Cannot verify pg#Pool text |
| 214 | `PG-008` | [src/server/postgres-bootstrap.ts:122](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L122) | Cannot verify pg#Pool text |
| 215 | `PG-008` | [src/server/postgres-bootstrap.ts:137](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L137) | Cannot verify pg#Pool text |
| 216 | `PG-008` | [src/server/postgres-event-store.ts:248](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L248) | Cannot verify pg#Pool text |
| 217 | `PG-008` | [src/server/postgres-event-store.ts:271](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L271) | Cannot verify pg#Pool text |
| 218 | `PG-008` | [src/server/postgres-event-store.ts:277](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L277) | Cannot verify pg#Pool text |
| 219 | `PG-008` | [src/server/postgres-event-store.ts:299](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L299) | Cannot verify pg#Pool text |
| 220 | `PG-008` | [src/server/postgres-event-store.ts:307](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L307) | Cannot verify pg#Pool text |
| 221 | `PG-008` | [src/server/postgres-event-store.ts:317](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L317) | Cannot verify pg#Pool text |
| 222 | `PG-008` | [src/server/postgres-event-store.ts:321](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L321) | Cannot verify pg#Pool text |
| 223 | `PG-008` | [src/server/sql/sql-db.ts:170](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L170) | Cannot verify pg#Pool text |
| 224 | `PG-008` | [src/server/sql/sql-db.ts:175](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L175) | Cannot verify pg#Pool text |
| 225 | `PG-008` | [src/server/sql/sql-db.ts:182](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L182) | Cannot verify pg#Pool text |
| 226 | `PG-010` | [scripts/compare-sqlite-postgres.mjs:21](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/compare-sqlite-postgres.mjs#L21) | Unresolved argument of pg#default.Pool |
| 227 | `PG-010` | [scripts/migrate-sqlite-to-postgres.mjs:105](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/migrate-sqlite-to-postgres.mjs#L105) | Unresolved condition argument of pg#default.Pool |
| 228 | `PG-010` | [src/server/postgres-bootstrap.ts:98](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L98) | Unresolved condition argument of pg#Pool |
| 229 | `PG-010` | [src/server/postgres-bootstrap.ts:122](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L122) | Unresolved argument of pg#Pool |
| 230 | `PG-010` | [src/server/postgres-bootstrap.ts:137](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L137) | Unresolved argument of pg#Pool |
| 231 | `PG-010` | [src/server/postgres-event-store.ts:248](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L248) | Unresolved argument of pg#Pool |
| 232 | `PG-010` | [src/server/postgres-event-store.ts:271](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L271) | Unresolved argument of pg#Pool |
| 233 | `PG-010` | [src/server/postgres-event-store.ts:277](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L277) | Unresolved argument of pg#Pool |
| 234 | `PG-010` | [src/server/postgres-event-store.ts:299](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L299) | Unresolved argument of pg#Pool |
| 235 | `PG-010` | [src/server/postgres-event-store.ts:307](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L307) | Unresolved argument of pg#Pool |
| 236 | `PG-010` | [src/server/postgres-event-store.ts:317](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L317) | Unresolved argument of pg#Pool |
| 237 | `PG-010` | [src/server/postgres-event-store.ts:321](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L321) | Unresolved argument of pg#Pool |
| 238 | `PG-010` | [src/server/sql/sql-db.ts:170](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L170) | Unresolved argument of pg#Pool |
| 239 | `PG-010` | [src/server/sql/sql-db.ts:175](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L175) | Unresolved argument of pg#Pool |
| 240 | `PG-010` | [src/server/sql/sql-db.ts:182](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L182) | Unresolved argument of pg#Pool |
| 241 | `PG-019` | [scripts/compare-sqlite-postgres.mjs:21](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/scripts/compare-sqlite-postgres.mjs#L21) | Unresolved argument of pg#default.Pool |
| 242 | `PG-019` | [src/server/postgres-bootstrap.ts:122](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L122) | Unresolved argument of pg#Pool |
| 243 | `PG-019` | [src/server/postgres-bootstrap.ts:137](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-bootstrap.ts#L137) | Unresolved argument of pg#Pool |
| 244 | `PG-019` | [src/server/postgres-event-store.ts:248](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L248) | Unresolved argument of pg#Pool |
| 245 | `PG-019` | [src/server/postgres-event-store.ts:271](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L271) | Unresolved argument of pg#Pool |
| 246 | `PG-019` | [src/server/postgres-event-store.ts:277](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L277) | Unresolved argument of pg#Pool |
| 247 | `PG-019` | [src/server/postgres-event-store.ts:299](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L299) | Unresolved argument of pg#Pool |
| 248 | `PG-019` | [src/server/postgres-event-store.ts:307](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L307) | Unresolved argument of pg#Pool |
| 249 | `PG-019` | [src/server/postgres-event-store.ts:317](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L317) | Unresolved argument of pg#Pool |
| 250 | `PG-019` | [src/server/postgres-event-store.ts:321](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/postgres-event-store.ts#L321) | Unresolved argument of pg#Pool |
| 251 | `PG-019` | [src/server/sql/sql-db.ts:170](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L170) | Unresolved argument of pg#Pool |
| 252 | `PG-019` | [src/server/sql/sql-db.ts:175](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L175) | Unresolved argument of pg#Pool |
| 253 | `PG-019` | [src/server/sql/sql-db.ts:182](https://github.com/borgdev/anant-renal/blob/e24073636bac5a9b3ef773aa318b8cf411cf123e/src/server/sql/sql-db.ts#L182) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.23, 16.2.6 | 0 | 75 | 69 | 427 |
| `drizzle-orm` | 0.45.2 | 0 | 449 | 19 | 0 |
| `react` | 19.2.6, 19.2.8 | 0 | 275 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 53 | 84 | 38 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 96 |
| `zod` | 4.4.3 | 0 | 85 | 0 | 0 |
| `fastify` | 5.11.3 | 0 | 15 | 41 | 21 |
| `ioredis` | 6.0.0 | 0 | 1 | 22 | 2 |
| `bullmq` | 6.0.11 | 0 | 1 | 18 | 0 |
| `@vitejs/plugin-react` | 4.7.0, 6.0.2 | 0 | 1 | 0 | 6 |
| `react-dom` | 19.2.6, 19.2.8 | 0 | 1 | 0 | 0 |
| `vite` | 5.4.21, 8.0.13 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.2.1, 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **957** | **253** | **590** |

<details>
<summary>Results by rule (95 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 3 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 2 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 2 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 2 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 36 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 15 | 8 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 359 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 37 | 9 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 2 | 2 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 4 | 10 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 12 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 4 | 10 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 12 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 2 | 9 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 4 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 4 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 4 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 4 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 11 | 171 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 18 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 11 | 171 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 24 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 8 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 10 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 15 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 15 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 12 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 28 | 8 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 15 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 20 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 6 | 13 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 6 | 13 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 15 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 15 | 4 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 11 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 4 | 15 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 2 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 2 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 6 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 6 | 13 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 7 | 0 | 14 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 5 | 0 | 2 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 69 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 52 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 154 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 95 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 21 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 42 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 2.1.9 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vite-plugin`, `@fastify/cors`, `@fastify/rate-limit`, `@fastify/static`, `@fastify/swagger`, `@fastify/swagger-ui`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/three`, `@vitejs/plugin-rsc`, `cql-exec-fhir`, `cql-execution`, `drizzle-kit`, `eslint`, `eslint-config-next`, `kafkajs`, `lucide-react`, `react-server-dom-webpack`, `testcontainers`, `three`, `tsx`, `typescript`, `vinext`, `wrangler`, `xlsx`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/borgdev/anant-renal.git
cd anant-renal
git checkout e24073636bac5a9b3ef773aa318b8cf411cf123e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
