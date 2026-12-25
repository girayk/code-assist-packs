# MerlinStacks/overseek

The scan reported 9 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [MerlinStacks/overseek](https://github.com/MerlinStacks/overseek), "Self-hosted WooCommerce command center with real-time analytics, unified inbox, AI marketing co-pilot, and inventory management" |
| Commit | [`c181730`](https://github.com/MerlinStacks/overseek/tree/c181730c1b8ed451930dc6406a64ea05926c0234) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,958 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13,520 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 9 | Code Assist found that the code breaks the rule |
| Passed | 8,658 | The code follows the rule |
| Open | 240 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4,613 | The rule does not concern this place or the installed version |
| **Total** | **13,520** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MerlinStacks__overseek.csv.gz](MerlinStacks__overseek.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PRISMA-011`, 9 places

| | |
|---|---|
| Rule | `PRISMA-011` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `@prisma/client` 7.8.0 |
| Review | Confirmed by reading the code |

**Problem.** new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws.

**Fix.** Pass a driver adapter, for example new PrismaClient({ adapter }), or an Accelerate URL, new PrismaClient({ accelerateUrl }).

<details>
<summary>All 9 places</summary>

- [server/scripts/check\_keys.ts:2](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/check_keys.ts#L2)
- [server/scripts/check\_sync\_status.ts:3](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/check_sync_status.ts#L3)
- [server/scripts/get\_test\_account.ts:2](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/get_test_account.ts#L2)
- [server/scripts/get\_url.ts:2](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/get_url.ts#L2)
- [server/scripts/list\_accounts.ts:2](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/list_accounts.ts#L2)
- [server/scripts/seed-help.ts:3](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/seed-help.ts#L3)
- [server/scripts/seed\_help\_articles.ts:9](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/seed_help_articles.ts#L9)
- [server/scripts/test\_service.ts:4](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/test_service.ts#L4)
- [server/scripts/trigger\_product\_sync.ts:4](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/trigger_product_sync.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 206 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 34 | It is added in a way that the source does not show completely. |
| **Total** | **240** | |

<details>
<summary>All 240 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [client/src/components/chat/ContactPanel.tsx:372](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/chat/ContactPanel.tsx#L372) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [client/src/components/chat/ContactPanel.tsx:395](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/chat/ContactPanel.tsx#L395) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [client/src/components/chat/ContactPanel.tsx:421](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/chat/ContactPanel.tsx#L421) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [client/src/components/chat/MergeModal.tsx:179](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/chat/MergeModal.tsx#L179) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [client/src/components/chat/MessageBubble.tsx:400](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/chat/MessageBubble.tsx#L400) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [client/src/components/products/ProductStockMovements.tsx:102](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/products/ProductStockMovements.tsx#L102) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [client/src/components/products/ProductStockMovements.tsx:102](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/products/ProductStockMovements.tsx#L102) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [client/src/components/shared/HistoryTimeline.tsx:159](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/shared/HistoryTimeline.tsx#L159) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-015` | [client/src/components/chat/ConversationItem.tsx:77](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/chat/ConversationItem.tsx#L77) | A condition decides whether date-fns#formatDistanceToNow runs |
| 10 | `DATEFNS-015` | [client/src/pages/AbandonedCartsPage.tsx:222](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/pages/AbandonedCartsPage.tsx#L222) | Unresolved argument of date-fns#formatDistanceToNow |
| 11 | `DATEFNS-015` | [client/src/pages/ProductEditPage.tsx:170](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/pages/ProductEditPage.tsx#L170) | A condition decides whether date-fns#formatDistanceToNow runs |
| 12 | `DATEFNS-015` | [client/src/pages/ProductEditPage.tsx:173](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/pages/ProductEditPage.tsx#L173) | A condition decides whether date-fns#formatDistanceToNow runs |
| 13 | `FASTIFY-014` | [server/src/app.ts:169](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/app.ts#L169) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [server/src/routes/routeHelpers.safety.test.ts:7](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/routeHelpers.safety.test.ts#L7) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-016` | [server/src/app.ts:169](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/app.ts#L169) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [server/src/routes/routeHelpers.safety.test.ts:7](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/routeHelpers.safety.test.ts#L7) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-021` | [server/src/app.ts:169](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/app.ts#L169) | Cannot verify fastify#default schema.body |
| 18 | `FASTIFY-021` | [server/src/routes/routeHelpers.safety.test.ts:7](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/routeHelpers.safety.test.ts#L7) | Cannot verify fastify#default schema.body |
| 19 | `JWT-002` | [server/src/utils/auth.ts:43](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/utils/auth.ts#L43) | Unresolved argument of jsonwebtoken#default.sign |
| 20 | `JWT-002` | [server/src/utils/auth.ts:75](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/utils/auth.ts#L75) | Unresolved argument of jsonwebtoken#default.sign |
| 21 | `JWT-003` | [server/src/utils/auth.ts:47](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/utils/auth.ts#L47) | Unresolved argument of jsonwebtoken#default.verify |
| 22 | `JWT-004` | [server/src/utils/auth.ts:47](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/utils/auth.ts#L47) | Unresolved argument of jsonwebtoken#default.verify |
| 23 | `PG-001` | [server/scripts/migration-repair/preflight.js:66](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L66) | Unresolved argument of pg#Client |
| 24 | `PG-001` | [server/scripts/tests/fresh-install.native.test.js:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L31) | Unresolved argument of pg#Client |
| 25 | `PG-001` | [server/scripts/tests/fresh-install.native.test.js:71](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L71) | Unresolved argument of pg#Client |
| 26 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:53](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L53) | Unresolved argument of pg#Client |
| 27 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:65](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L65) | Unresolved argument of pg#Client |
| 28 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:67](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L67) | Unresolved argument of pg#Client |
| 29 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:74](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L74) | Unresolved argument of pg#Client |
| 30 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:81](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L81) | Unresolved argument of pg#Client |
| 31 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:82](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L82) | Unresolved argument of pg#Client |
| 32 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:98](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L98) | Unresolved argument of pg#Client |
| 33 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:99](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L99) | Unresolved argument of pg#Client |
| 34 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:116](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L116) | Unresolved argument of pg#Client |
| 35 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:120](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L120) | Unresolved argument of pg#Client |
| 36 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:122](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L122) | Unresolved argument of pg#Client |
| 37 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:124](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L124) | Unresolved argument of pg#Client |
| 38 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:125](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L125) | Unresolved argument of pg#Client |
| 39 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:127](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L127) | Unresolved argument of pg#Client |
| 40 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:129](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L129) | Unresolved argument of pg#Client |
| 41 | `PG-001` | [server/scripts/tests/migration-repair.native.test.js:150](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L150) | Unresolved argument of pg#Client |
| 42 | `PG-001` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:154](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L154) | Unresolved argument of pg#Client |
| 43 | `PG-004` | [server/scripts/migration-repair/preflight.js:66](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L66) | Unresolved argument of pg#Client |
| 44 | `PG-004` | [server/scripts/migration-repair/preflight.js:74](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L74) | Unresolved condition argument of pg#Client |
| 45 | `PG-004` | [server/scripts/tests/fresh-install.native.test.js:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L31) | Unresolved argument of pg#Client |
| 46 | `PG-004` | [server/scripts/tests/fresh-install.native.test.js:71](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L71) | Unresolved argument of pg#Client |
| 47 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L17) | Unresolved condition argument of pg#Client |
| 48 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:53](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L53) | Unresolved argument of pg#Client |
| 49 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:65](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L65) | Unresolved argument of pg#Client |
| 50 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:67](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L67) | Unresolved argument of pg#Client |
| 51 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:74](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L74) | Unresolved argument of pg#Client |
| 52 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:81](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L81) | Unresolved argument of pg#Client |
| 53 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:82](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L82) | Unresolved argument of pg#Client |
| 54 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:98](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L98) | Unresolved argument of pg#Client |
| 55 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:99](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L99) | Unresolved argument of pg#Client |
| 56 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:116](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L116) | Unresolved argument of pg#Client |
| 57 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:120](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L120) | Unresolved argument of pg#Client |
| 58 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:122](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L122) | Unresolved argument of pg#Client |
| 59 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:124](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L124) | Unresolved argument of pg#Client |
| 60 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:125](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L125) | Unresolved argument of pg#Client |
| 61 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:127](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L127) | Unresolved argument of pg#Client |
| 62 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:129](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L129) | Unresolved argument of pg#Client |
| 63 | `PG-004` | [server/scripts/tests/migration-repair.native.test.js:150](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L150) | Unresolved argument of pg#Client |
| 64 | `PG-004` | [server/src/routes/orders/attribution.test.ts:57](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/orders/attribution.test.ts#L57) | Unresolved condition argument of pg#Client |
| 65 | `PG-004` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L31) | Unresolved condition argument of pg#Client |
| 66 | `PG-004` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:76](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L76) | Unresolved condition argument of pg#Client |
| 67 | `PG-004` | [server/src/services/analytics/reportAggregation.integration.test.ts:16](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/reportAggregation.integration.test.ts#L16) | Unresolved condition argument of pg#Client |
| 68 | `PG-004` | [server/src/services/queue/automationRecovery.integration.test.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/queue/automationRecovery.integration.test.ts#L14) | Unresolved condition argument of pg#Client |
| 69 | `PG-004` | [server/src/services/scheduler/lifecycleCustomers.integration.test.ts:12](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/scheduler/lifecycleCustomers.integration.test.ts#L12) | Unresolved condition argument of pg#Client |
| 70 | `PG-004` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L17) | Unresolved condition argument of pg#Client |
| 71 | `PG-004` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:154](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L154) | Unresolved argument of pg#Client |
| 72 | `PG-006` | [server/scripts/migration-repair/preflight.js:66](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L66) | Unresolved argument of pg#Client |
| 73 | `PG-006` | [server/scripts/tests/fresh-install.native.test.js:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L31) | Unresolved argument of pg#Client |
| 74 | `PG-006` | [server/scripts/tests/fresh-install.native.test.js:71](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L71) | Unresolved argument of pg#Client |
| 75 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L17) | Unresolved argument of pg#Client |
| 76 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:53](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L53) | Unresolved argument of pg#Client |
| 77 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:65](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L65) | Unresolved argument of pg#Client |
| 78 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:67](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L67) | Unresolved argument of pg#Client |
| 79 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:74](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L74) | Unresolved argument of pg#Client |
| 80 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:81](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L81) | Unresolved argument of pg#Client |
| 81 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:82](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L82) | Unresolved argument of pg#Client |
| 82 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:98](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L98) | Unresolved argument of pg#Client |
| 83 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:99](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L99) | Unresolved argument of pg#Client |
| 84 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:116](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L116) | Unresolved argument of pg#Client |
| 85 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:120](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L120) | Unresolved argument of pg#Client |
| 86 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:122](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L122) | Unresolved argument of pg#Client |
| 87 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:124](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L124) | Unresolved argument of pg#Client |
| 88 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:125](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L125) | Unresolved argument of pg#Client |
| 89 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:127](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L127) | Unresolved argument of pg#Client |
| 90 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:129](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L129) | Unresolved argument of pg#Client |
| 91 | `PG-006` | [server/scripts/tests/migration-repair.native.test.js:150](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L150) | Unresolved argument of pg#Client |
| 92 | `PG-006` | [server/src/routes/orders/attribution.test.ts:57](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/orders/attribution.test.ts#L57) | Unresolved argument of pg#Client |
| 93 | `PG-006` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L31) | Unresolved argument of pg#Client |
| 94 | `PG-006` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:76](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L76) | Unresolved argument of pg#Client |
| 95 | `PG-006` | [server/src/services/analytics/reportAggregation.integration.test.ts:16](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/reportAggregation.integration.test.ts#L16) | Unresolved argument of pg#Client |
| 96 | `PG-006` | [server/src/services/queue/automationRecovery.integration.test.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/queue/automationRecovery.integration.test.ts#L14) | Unresolved argument of pg#Client |
| 97 | `PG-006` | [server/src/services/scheduler/lifecycleCustomers.integration.test.ts:12](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/scheduler/lifecycleCustomers.integration.test.ts#L12) | Unresolved argument of pg#Client |
| 98 | `PG-006` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L17) | Unresolved argument of pg#Client |
| 99 | `PG-006` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:154](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L154) | Unresolved argument of pg#Client |
| 100 | `PG-008` | [server/scripts/migration-repair/preflight.js:66](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L66) | Cannot verify pg#Client text |
| 101 | `PG-008` | [server/scripts/migration-repair/preflight.js:74](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L74) | Cannot verify pg#Client text |
| 102 | `PG-008` | [server/scripts/tests/fresh-install.native.test.js:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L31) | Cannot verify pg#Client text |
| 103 | `PG-008` | [server/scripts/tests/fresh-install.native.test.js:71](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L71) | Cannot verify pg#Client text |
| 104 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L17) | Cannot verify pg#Client text |
| 105 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:53](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L53) | Cannot verify pg#Client text |
| 106 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:65](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L65) | Cannot verify pg#Client text |
| 107 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:67](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L67) | Cannot verify pg#Client text |
| 108 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:74](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L74) | Cannot verify pg#Client text |
| 109 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:81](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L81) | Cannot verify pg#Client text |
| 110 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:82](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L82) | Cannot verify pg#Client text |
| 111 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:98](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L98) | Cannot verify pg#Client text |
| 112 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:99](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L99) | Cannot verify pg#Client text |
| 113 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:116](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L116) | Cannot verify pg#Client text |
| 114 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:120](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L120) | Cannot verify pg#Client text |
| 115 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:122](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L122) | Cannot verify pg#Client text |
| 116 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:124](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L124) | Cannot verify pg#Client text |
| 117 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:125](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L125) | Cannot verify pg#Client text |
| 118 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:127](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L127) | Cannot verify pg#Client text |
| 119 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:129](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L129) | Cannot verify pg#Client text |
| 120 | `PG-008` | [server/scripts/tests/migration-repair.native.test.js:150](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L150) | Cannot verify pg#Client text |
| 121 | `PG-008` | [server/src/routes/orders/attribution.test.ts:57](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/orders/attribution.test.ts#L57) | Cannot verify pg#Client text |
| 122 | `PG-008` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L31) | Cannot verify pg#Client text |
| 123 | `PG-008` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:76](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L76) | Cannot verify pg#Client text |
| 124 | `PG-008` | [server/src/services/analytics/reportAggregation.integration.test.ts:16](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/reportAggregation.integration.test.ts#L16) | Cannot verify pg#Client text |
| 125 | `PG-008` | [server/src/services/queue/automationRecovery.integration.test.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/queue/automationRecovery.integration.test.ts#L14) | Cannot verify pg#Client text |
| 126 | `PG-008` | [server/src/services/scheduler/lifecycleCustomers.integration.test.ts:12](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/scheduler/lifecycleCustomers.integration.test.ts#L12) | Cannot verify pg#Client text |
| 127 | `PG-008` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L17) | Cannot verify pg#Client text |
| 128 | `PG-008` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:154](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L154) | Cannot verify pg#Client text |
| 129 | `PG-010` | [server/scripts/migration-repair/preflight.js:66](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L66) | Unresolved argument of pg#Client |
| 130 | `PG-010` | [server/scripts/migration-repair/preflight.js:74](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L74) | Unresolved condition argument of pg#Client |
| 131 | `PG-010` | [server/scripts/tests/fresh-install.native.test.js:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L31) | Unresolved argument of pg#Client |
| 132 | `PG-010` | [server/scripts/tests/fresh-install.native.test.js:71](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L71) | Unresolved argument of pg#Client |
| 133 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L17) | Unresolved condition argument of pg#Client |
| 134 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:53](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L53) | Unresolved argument of pg#Client |
| 135 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:65](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L65) | Unresolved argument of pg#Client |
| 136 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:67](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L67) | Unresolved argument of pg#Client |
| 137 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:74](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L74) | Unresolved argument of pg#Client |
| 138 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:81](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L81) | Unresolved argument of pg#Client |
| 139 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:82](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L82) | Unresolved argument of pg#Client |
| 140 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:98](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L98) | Unresolved argument of pg#Client |
| 141 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:99](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L99) | Unresolved argument of pg#Client |
| 142 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:116](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L116) | Unresolved argument of pg#Client |
| 143 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:120](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L120) | Unresolved argument of pg#Client |
| 144 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:122](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L122) | Unresolved argument of pg#Client |
| 145 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:124](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L124) | Unresolved argument of pg#Client |
| 146 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:125](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L125) | Unresolved argument of pg#Client |
| 147 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:127](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L127) | Unresolved argument of pg#Client |
| 148 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:129](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L129) | Unresolved argument of pg#Client |
| 149 | `PG-010` | [server/scripts/tests/migration-repair.native.test.js:150](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L150) | Unresolved argument of pg#Client |
| 150 | `PG-010` | [server/src/routes/orders/attribution.test.ts:57](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/orders/attribution.test.ts#L57) | Unresolved condition argument of pg#Client |
| 151 | `PG-010` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:31](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L31) | Unresolved condition argument of pg#Client |
| 152 | `PG-010` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:76](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L76) | Unresolved condition argument of pg#Client |
| 153 | `PG-010` | [server/src/services/analytics/reportAggregation.integration.test.ts:16](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/reportAggregation.integration.test.ts#L16) | Unresolved condition argument of pg#Client |
| 154 | `PG-010` | [server/src/services/queue/automationRecovery.integration.test.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/queue/automationRecovery.integration.test.ts#L14) | Unresolved condition argument of pg#Client |
| 155 | `PG-010` | [server/src/services/scheduler/lifecycleCustomers.integration.test.ts:12](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/scheduler/lifecycleCustomers.integration.test.ts#L12) | Unresolved condition argument of pg#Client |
| 156 | `PG-010` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L17) | Unresolved condition argument of pg#Client |
| 157 | `PG-010` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:154](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L154) | Unresolved argument of pg#Client |
| 158 | `PG-011` | [server/scripts/migration-repair/fresh-install.js:64](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/fresh-install.js#L64) | Cannot verify pg#Client sslnegotiation |
| 159 | `PG-011` | [server/scripts/migration-repair/preflight.js:35](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/migration-repair/preflight.js#L35) | Cannot verify pg#Client sslnegotiation |
| 160 | `PG-011` | [server/scripts/repair\_migration\_history.js:212](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/repair_migration_history.js#L212) | Cannot verify pg#Client sslnegotiation |
| 161 | `PG-011` | [server/scripts/repair\_migration\_history.js:223](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/repair_migration_history.js#L223) | Cannot verify pg#Client sslnegotiation |
| 162 | `PG-011` | [server/scripts/tests/fresh-install.native.test.js:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/fresh-install.native.test.js#L17) | Cannot verify pg#Client sslnegotiation |
| 163 | `PG-011` | [server/scripts/tests/migration-repair.native.test.js:11](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L11) | Cannot verify pg#Client sslnegotiation |
| 164 | `PG-011` | [server/scripts/tests/migration-repair.native.test.js:86](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/scripts/tests/migration-repair.native.test.js#L86) | Cannot verify pg#Client sslnegotiation |
| 165 | `PG-011` | [server/src/routes/orders/attribution.test.ts:43](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/orders/attribution.test.ts#L43) | Cannot verify pg#Client sslnegotiation |
| 166 | `PG-011` | [server/src/services/\_\_tests\_\_/ContactMaterialization.sql.test.ts:26](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/__tests__/ContactMaterialization.sql.test.ts#L26) | Cannot verify pg#Client sslnegotiation |
| 167 | `PG-011` | [server/src/services/analytics/reportAggregation.integration.test.ts:12](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/reportAggregation.integration.test.ts#L12) | Cannot verify pg#Client sslnegotiation |
| 168 | `PG-011` | [server/src/services/queue/automationRecovery.integration.test.ts:9](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/queue/automationRecovery.integration.test.ts#L9) | Cannot verify pg#Client sslnegotiation |
| 169 | `PG-011` | [server/src/services/scheduler/lifecycleCustomers.integration.test.ts:9](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/scheduler/lifecycleCustomers.integration.test.ts#L9) | Cannot verify pg#Client sslnegotiation |
| 170 | `PG-011` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:16](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L16) | Cannot verify pg#Client sslnegotiation |
| 171 | `PG-011` | [server/src/services/sync/\_\_tests\_\_/orderCustomerTotals.sql.test.ts:152](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/sync/__tests__/orderCustomerTotals.sql.test.ts#L152) | Cannot verify pg#Client sslnegotiation |
| 172 | `REACT-DOM-003` | [client/src/components/layout/Sidebar.tsx:575](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/layout/Sidebar.tsx#L575) | A condition decides whether react-dom#createPortal runs |
| 173 | `REACT-DOM-003` | [client/src/components/marketing/SendEmailConfig.tsx:238](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/marketing/SendEmailConfig.tsx#L238) | A condition decides whether react-dom#createPortal runs |
| 174 | `REACT-DOM-003` | [client/src/components/marketing/emailDesignerV2/DeliveryPreview.tsx:50](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/marketing/emailDesignerV2/DeliveryPreview.tsx#L50) | A condition decides whether react-dom#createPortal runs |
| 175 | `REACT-DOM-003` | [client/src/components/orders/FraudRiskIndicator.tsx:85](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/orders/FraudRiskIndicator.tsx#L85) | A condition decides whether react-dom#createPortal runs |
| 176 | `REACT-DOM-003` | [client/src/components/ui/Tabs.tsx:93](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/ui/Tabs.tsx#L93) | A condition decides whether react-dom#createPortal runs |
| 177 | `REACT-DOM-003` | [client/src/pages/mobile/MobileOrderDetail.tsx:608](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/pages/mobile/MobileOrderDetail.tsx#L608) | A condition decides whether react-dom#createPortal runs |
| 178 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:84](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L84) | Unresolved argument of socket.io#Server |
| 179 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:85](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L85) | Unresolved argument of socket.io#Server |
| 180 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:95](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L95) | Unresolved argument of socket.io#Server |
| 181 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:96](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L96) | Unresolved argument of socket.io#Server |
| 182 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:155](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L155) | Unresolved argument of socket.io#Server |
| 183 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:165](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L165) | Unresolved argument of socket.io#Server |
| 184 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:188](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L188) | Unresolved argument of socket.io#Server |
| 185 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:189](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L189) | Unresolved argument of socket.io#Server |
| 186 | `SOCKETIO-001` | [server/src/config/socketHandlers.ts:198](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socketHandlers.ts#L198) | Unresolved argument of socket.io#Server |
| 187 | `SOCKETIO-001` | [server/src/services/ChatService.ts:526](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ChatService.ts#L526) | Unresolved argument of socket.io#Server |
| 188 | `SOCKETIO-001` | [server/src/services/ChatService.ts:533](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ChatService.ts#L533) | Unresolved argument of socket.io#Server |
| 189 | `SOCKETIO-001` | [server/src/services/ChatService.ts:589](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ChatService.ts#L589) | Unresolved argument of socket.io#Server |
| 190 | `SOCKETIO-001` | [server/src/services/ChatService.ts:643](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ChatService.ts#L643) | Unresolved argument of socket.io#Server |
| 191 | `SOCKETIO-001` | [server/src/services/ChatService.ts:725](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ChatService.ts#L725) | Unresolved argument of socket.io#Server |
| 192 | `SOCKETIO-001` | [server/src/services/ChatService.ts:726](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ChatService.ts#L726) | Unresolved argument of socket.io#Server |
| 193 | `SOCKETIO-001` | [server/src/services/ChatService.ts:727](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ChatService.ts#L727) | Unresolved argument of socket.io#Server |
| 194 | `SOCKETIO-001` | [server/src/services/ChatService.ts:728](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ChatService.ts#L728) | Unresolved argument of socket.io#Server |
| 195 | `SOCKETIO-001` | [server/src/services/EmailIngestion.ts:155](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/EmailIngestion.ts#L155) | Unresolved argument of socket.io#Server |
| 196 | `SOCKETIO-001` | [server/src/services/EmailIngestion.ts:156](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/EmailIngestion.ts#L156) | Unresolved argument of socket.io#Server |
| 197 | `SOCKETIO-001` | [server/src/services/EmailIngestion.ts:398](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/EmailIngestion.ts#L398) | Unresolved argument of socket.io#Server |
| 198 | `SOCKETIO-001` | [server/src/services/EmailIngestion.ts:399](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/EmailIngestion.ts#L399) | Unresolved argument of socket.io#Server |
| 199 | `SOCKETIO-004` | [server/src/config/socket.ts:24](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/config/socket.ts#L24) | Unresolved argument of socket.io#Server |
| 200 | `TQ-QUERY-002` | [client/src/hooks/useApiQuery.safety.test.tsx:7](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useApiQuery.safety.test.tsx#L7) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 201 | `TQ-QUERY-006` | [client/src/hooks/useApiQuery.ts:42](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useApiQuery.ts#L42) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 202 | `TQ-QUERY-012` | [client/src/hooks/useApiQuery.ts:42](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useApiQuery.ts#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 203 | `TQ-QUERY-012` | [client/src/hooks/useProductSearchInsights.ts:26](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useProductSearchInsights.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 204 | `TQ-QUERY-012` | [client/src/hooks/useProductSearchInsights.ts:35](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useProductSearchInsights.ts#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 205 | `TQ-QUERY-012` | [client/src/hooks/useSeoTransport.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useSeoTransport.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 206 | `TQ-QUERY-014` | [client/src/hooks/useSeoTransport.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useSeoTransport.ts#L14) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 207 | `TQ-QUERY-015` | [client/src/hooks/useSeoTransport.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useSeoTransport.ts#L14) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 208 | `TQ-QUERY-016` | [client/src/hooks/useSeoTransport.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useSeoTransport.ts#L14) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 209 | `TQ-QUERY-017` | [client/src/hooks/useSeoTransport.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useSeoTransport.ts#L14) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 210 | `TQ-QUERY-019` | [client/src/hooks/useSeoTransport.ts:14](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/hooks/useSeoTransport.ts#L14) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 211 | `VITE-007` | [client/vite.config.ts:13](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/vite.config.ts#L13) | Unresolved argument of vite#loadEnv |
| 212 | `ZOD-027` | [server/src/services/OrderTaggingService.ts:10](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/OrderTaggingService.ts#L10) | Unresolved argument of zod#z.object |
| 213 | `ZOD-027` | [server/src/services/SupplierCreation.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/SupplierCreation.ts#L17) | A condition decides whether zod#z.object runs |
| 214 | `ZOD-027` | [server/src/services/SupplierCreation.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/SupplierCreation.ts#L17) | A condition decides whether zod#z.object runs |
| 215 | `ZOD-027` | [server/src/services/ai/AiManagerService.ts:15](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ai/AiManagerService.ts#L15) | A condition decides whether zod#z.object runs |
| 216 | `ZOD-027` | [server/src/services/ai\_tools.ts:355](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ai_tools.ts#L355) | Unresolved argument of zod#z.object |
| 217 | `ZOD-027` | [server/src/services/analytics/ReportWorker.ts:69](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/ReportWorker.ts#L69) | A condition decides whether zod#z.object runs |
| 218 | `ZOD-027` | [server/src/services/customers/SafeCustomerMerge.ts:18](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/customers/SafeCustomerMerge.ts#L18) | A condition decides whether zod#z.object runs |
| 219 | `ZOD-029` | [server/src/services/ai\_tools.ts:351](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ai_tools.ts#L351) | A condition decides whether zod#z.enum runs |
| 220 | `ZOD-029` | [server/src/services/analytics/ReportWorker.ts:69](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/ReportWorker.ts#L69) | A condition decides whether zod#z.enum runs |
| 221 | `ZOD-029` | [server/src/services/analytics/ReportWorker.ts:70](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/ReportWorker.ts#L70) | A condition decides whether zod#z.enum runs |
| 222 | `ZOD-029` | [server/src/services/analytics/ReportWorker.ts:71](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/ReportWorker.ts#L71) | A condition decides whether zod#z.enum runs |
| 223 | `ZOD-031` | [server/src/services/analytics/ReportWorker.ts:70](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/analytics/ReportWorker.ts#L70) | A condition decides whether zod#z.array runs |
| 224 | `ZOD-056` | [client/src/components/settings/EmailAccountForm.tsx:39](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/settings/EmailAccountForm.tsx#L39) | A condition decides whether zod#z.string runs |
| 225 | `ZOD-056` | [client/src/components/settings/EmailAccountForm.tsx:39](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/components/settings/EmailAccountForm.tsx#L39) | A condition decides whether zod#z.number runs |
| 226 | `ZOD-056` | [client/src/pages/SeoContentPage.tsx:19](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/client/src/pages/SeoContentPage.tsx#L19) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 227 | `ZOD-056` | [server/src/routes/internalProducts.ts:109](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/internalProducts.ts#L109) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 228 | `ZOD-056` | [server/src/routes/internalProducts.ts:205](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/routes/internalProducts.ts#L205) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 229 | `ZOD-056` | [server/src/services/SupplierCreation.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/SupplierCreation.ts#L17) | A condition decides whether zod#z.string runs |
| 230 | `ZOD-056` | [server/src/services/SupplierCreation.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/SupplierCreation.ts#L17) | A condition decides whether zod#z.string runs |
| 231 | `ZOD-056` | [server/src/services/SupplierCreation.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/SupplierCreation.ts#L17) | A condition decides whether zod#z.string runs |
| 232 | `ZOD-056` | [server/src/services/SupplierCreation.ts:17](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/SupplierCreation.ts#L17) | A condition decides whether zod#z.string runs |
| 233 | `ZOD-056` | [server/src/services/ai/AiManagerService.ts:15](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ai/AiManagerService.ts#L15) | A condition decides whether zod#z.string runs |
| 234 | `ZOD-056` | [server/src/services/ai/AiManagerService.ts:15](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/ai/AiManagerService.ts#L15) | A condition decides whether zod#z.number runs |
| 235 | `ZOD-056` | [server/src/services/customers/SafeCustomerMerge.ts:18](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/customers/SafeCustomerMerge.ts#L18) | A condition decides whether zod#z.string runs |
| 236 | `ZOD-056` | [server/src/services/customers/SafeCustomerMerge.ts:18](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/customers/SafeCustomerMerge.ts#L18) | A condition decides whether zod#z.string runs |
| 237 | `ZOD-056` | [server/src/services/customers/SafeCustomerMerge.ts:18](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/customers/SafeCustomerMerge.ts#L18) | A condition decides whether zod#z.string runs |
| 238 | `ZOD-056` | [server/src/services/customers/SafeCustomerMerge.ts:18](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/customers/SafeCustomerMerge.ts#L18) | A condition decides whether zod#z.number runs |
| 239 | `ZOD-056` | [server/src/services/customers/SafeCustomerMerge.ts:24](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/customers/SafeCustomerMerge.ts#L24) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 240 | `ZOD-056` | [server/src/services/events.ts:154](https://github.com/MerlinStacks/overseek/blob/c181730c1b8ed451930dc6406a64ea05926c0234/server/src/services/events.ts#L154) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 4,184 | 0 | 999 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 3,429 |
| `zod` | 4.4.3 | 0 | 1,821 | 29 | 0 |
| `react` | 19.2.7 | 0 | 1,721 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 546 | 149 | 89 |
| `fastify` | 5.10.0 | 0 | 131 | 6 | 4 |
| `@prisma/client` | 7.8.0 | 9 | 96 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 75 | 0 | 0 |
| `@tanstack/react-query` | 5.101.2 | 0 | 50 | 11 | 0 |
| `nodemailer` | 9.0.3 | 0 | 0 | 0 | 47 |
| `jsonwebtoken` | 9.0.3 | 0 | 15 | 4 | 5 |
| `socket.io` | 4.8.3 | 0 | 1 | 22 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 20 |
| `date-fns` | 4.4.0 | 0 | 1 | 12 | 0 |
| `@vitejs/plugin-react` | 6.0.3 | 0 | 8 | 0 | 4 |
| `bullmq` | 5.80.5 | 0 | 0 | 0 | 12 |
| `react-dom` | 19.2.7 | 0 | 4 | 6 | 0 |
| `pino` | 10.3.1 | 0 | 4 | 0 | 4 |
| `vite` | 8.1.5 | 0 | 1 | 1 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **9** | **8,658** | **240** | **4,613** |

<details>
<summary>Results by rule (144 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 5 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 5 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 2 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 8 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 4 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 9 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 9 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 112 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 3 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 3 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 3 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 3 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 84 | 20 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 75 | 29 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 76 | 28 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 29 | 75 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 104 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 75 | 29 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 14 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 14 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 14 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 14 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 104 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 9 | 6 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 15 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 15 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 15 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 15 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 15 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 15 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 13 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 108 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 17 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 9 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 491 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 112 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 951 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 6 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 21 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 837 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 228 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 837 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 228 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 837 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 66 | 0 | 162 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 306 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 617 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 837 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 228 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 23 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 6 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 4 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 5 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 5 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 7 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 8 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 130 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 898 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 400 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1,913 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 88 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 15 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 29 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 407 | 7 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 106 | 4 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 131 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,127 | 17 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `bullmq` 5.80.5 (rules cover 6.x), `ioredis` 5.11.1 (rules cover 6.x), `nodemailer` 9.0.3 (rules cover 10.x), `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 86 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bull-board/api`, `@bull-board/fastify`, `@elastic/elasticsearch`, `@eslint/js`, `@fastify/compress`, `@fastify/cors`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/rate-limit`, `@fastify/static`, `@fontsource/noto-sans`, `@lexical/html`, `@lexical/link`, `@lexical/list`, `@lexical/react`, `@lexical/rich-text`, `@lexical/selection`, `@lexical/utils`, `@prisma/adapter-pg`, `@prisma/client-runtime-utils`, `@sentry/react`, `@socket.io/redis-adapter`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/html-to-text`, `@types/jsonwebtoken`, `@types/mailparser`, `@types/node`, `@types/nodemailer`, `@types/pdfkit`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/react-grid-layout`, `@types/ua-parser-js`, `@vitest/coverage-v8`, `@woocommerce/woocommerce-rest-api`, `@xyflow/react`, `argon2`, `bcryptjs`, `clsx`, `cmdk`, `concurrently`, `dexie`, `dompurify`, `dotenv`, `echarts`, `echarts-for-react`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `google-ads-api`, `html-to-text`, `html2canvas`, `imapflow`, `jsdom`, `jspdf`, `jspdf-autotable`, `lexical`, `lint-staged`, `lucide-react`, `mailparser`, `maxmind`, `otplib`, `parse5`, `pdfkit`, `pino-pretty`, `prisma`, `qrcode`, `react-grid-layout`, `react-markdown`, `react-router-dom`, `react-virtuoso`, `remark-gfm`, `rollup-plugin-visualizer`, `sharp`, `socket.io-client`, `tailwind-merge`, `tsx`, `typescript`, `typescript-eslint`, `ua-parser-js`, `web-push`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MerlinStacks/overseek.git
cd overseek
git checkout c181730c1b8ed451930dc6406a64ea05926c0234
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
