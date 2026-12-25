# narduk-enterprises/narduk-libs

The scan reported no problems. 126 of the 2,620 checks stayed open.

| | |
|---|---|
| Project | [narduk-enterprises/narduk-libs](https://github.com/narduk-enterprises/narduk-libs) |
| Commit | [`047968c`](https://github.com/narduk-enterprises/narduk-libs/tree/047968c83552e76f6079df2532083b256552f1f3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,658 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,620 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 944 | The code follows the rule |
| Open | 126 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,550 | The rule does not concern this place or the installed version |
| **Total** | **2,620** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [narduk-enterprises__narduk-libs.csv.gz](narduk-enterprises__narduk-libs.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 124 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **126** | |

<details>
<summary>All 126 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [packages/modules/narduk-tenancy/server/utils/tenancy-atomic.ts:25](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-tenancy/server/utils/tenancy-atomic.ts#L25) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-018` | [packages/modules/narduk-core/tests/d1-query-chunking.test.ts:190](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/d1-query-chunking.test.ts#L190) | Unresolved argument of drizzle-orm/d1#drizzle |
| 3 | `DRIZZLE-018` | [packages/modules/narduk-core/tests/d1-query-chunking.test.ts:206](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/d1-query-chunking.test.ts#L206) | Unresolved argument of drizzle-orm/d1#drizzle |
| 4 | `DRIZZLE-018` | [packages/modules/narduk-core/tests/list-cursor.test.ts:178](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/list-cursor.test.ts#L178) | Unresolved argument of drizzle-orm/d1#drizzle |
| 5 | `NUXT-002` | [packages/modules/narduk-analytics/app/composables/useAdminGaOverview.ts:53](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-analytics/app/composables/useAdminGaOverview.ts#L53) | Unresolved argument of #imports#useAsyncData |
| 6 | `NUXT-002` | [packages/modules/narduk-analytics/app/composables/useAdminGscPerformance.ts:62](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-analytics/app/composables/useAdminGscPerformance.ts#L62) | Unresolved argument of #imports#useAsyncData |
| 7 | `NUXT-002` | [packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts:35](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts#L35) | Unresolved argument of #imports#useAsyncData |
| 8 | `NUXT-002` | [packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts:47](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts#L47) | Unresolved argument of #imports#useAsyncData |
| 9 | `NUXT-002` | [packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts:62](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts#L62) | Unresolved argument of #imports#useAsyncData |
| 10 | `NUXT-002` | [packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts:77](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts#L77) | Unresolved argument of #imports#useAsyncData |
| 11 | `NUXT-002` | [packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts:92](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts#L92) | Unresolved argument of #imports#useAsyncData |
| 12 | `NUXT-002` | [packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts:107](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-analytics/app/composables/useAdminPosthogDashboard.ts#L107) | Unresolved argument of #imports#useAsyncData |
| 13 | `NUXT-004` | [packages/modules/narduk-core/runtime/app/composables/useSsrNow.ts:35](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/composables/useSsrNow.ts#L35) | Unresolved argument of #imports#useState |
| 14 | `SUPABASE-002` | [packages/modules/narduk-auth/app/utils/managedSupabase.ts:81](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-auth/app/utils/managedSupabase.ts#L81) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-002` | [packages/modules/narduk-auth/server/utils/supabase.ts:90](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-auth/server/utils/supabase.ts#L90) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-002` | [packages/tooling/narduk-testkit/tests/server/kit/\_\_fixtures\_\_/managed-supabase-stub.ts:50](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/server/kit/__fixtures__/managed-supabase-stub.ts#L50) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-002` | [packages/tooling/narduk-testkit/tests/server/kit/\_\_fixtures\_\_/managed-supabase-stub.ts:57](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/server/kit/__fixtures__/managed-supabase-stub.ts#L57) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-002` | [packages/tooling/narduk-testkit/tests/server/kit/\_\_fixtures\_\_/managed-supabase-stub.ts:65](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/server/kit/__fixtures__/managed-supabase-stub.ts#L65) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SUPABASE-003` | [packages/modules/narduk-auth/app/utils/managedSupabase.ts:81](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-auth/app/utils/managedSupabase.ts#L81) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-003` | [packages/modules/narduk-auth/server/utils/supabase.ts:90](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-auth/server/utils/supabase.ts#L90) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `SUPABASE-003` | [packages/tooling/narduk-testkit/tests/server/kit/\_\_fixtures\_\_/managed-supabase-stub.ts:50](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/server/kit/__fixtures__/managed-supabase-stub.ts#L50) | Unresolved argument of @supabase/supabase-js#createClient |
| 22 | `SUPABASE-003` | [packages/tooling/narduk-testkit/tests/server/kit/\_\_fixtures\_\_/managed-supabase-stub.ts:57](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/server/kit/__fixtures__/managed-supabase-stub.ts#L57) | Unresolved argument of @supabase/supabase-js#createClient |
| 23 | `SUPABASE-003` | [packages/tooling/narduk-testkit/tests/server/kit/\_\_fixtures\_\_/managed-supabase-stub.ts:65](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/server/kit/__fixtures__/managed-supabase-stub.ts#L65) | Unresolved argument of @supabase/supabase-js#createClient |
| 24 | `SUPABASE-006` | [packages/modules/narduk-auth/server/utils/supabase.ts:90](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-auth/server/utils/supabase.ts#L90) | Cannot verify @supabase/supabase-js#createClient schema |
| 25 | `VUE-004` | [packages/design/narduk-charts/src/ssr.test.ts:41](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-charts/src/ssr.test.ts#L41) | Unresolved argument of vue#createSSRApp |
| 26 | `VUE-004` | [packages/design/narduk-shell/test/NeKpiTile.ssr.test.ts:36](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeKpiTile.ssr.test.ts#L36) | Unresolved argument of vue#createSSRApp |
| 27 | `VUE-004` | [packages/design/narduk-shell/test/NeStatusBadge.ssr.test.ts:32](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeStatusBadge.ssr.test.ts#L32) | Unresolved argument of vue#createSSRApp |
| 28 | `VUE-004` | [packages/design/narduk-shell/test/ssr.test.ts:58](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/ssr.test.ts#L58) | Unresolved argument of vue#createSSRApp |
| 29 | `VUE-004` | [packages/design/narduk-shell/test/support/ssr-app.ts:11](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/support/ssr-app.ts#L11) | Unresolved argument of vue#createSSRApp |
| 30 | `VUE-004` | [packages/design/narduk-ui/tests/ssr.test.ts:31](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-ui/tests/ssr.test.ts#L31) | Unresolved argument of vue#createSSRApp |
| 31 | `VUE-004` | [packages/modules/narduk-auth/tests/fixtures/auth-component-harness.ts:225](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-auth/tests/fixtures/auth-component-harness.ts#L225) | Unresolved argument of vue#createSSRApp |
| 32 | `VUE-005` | [packages/design/narduk-charts/e2e/main.ts:4](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-charts/e2e/main.ts#L4) | Unresolved argument of vue#createApp |
| 33 | `VUE-005` | [packages/design/narduk-charts/lab/main.ts:4](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-charts/lab/main.ts#L4) | Unresolved argument of vue#createApp |
| 34 | `VUE-005` | [packages/design/narduk-charts/src/components/hydration-warnings.ts:41](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-charts/src/components/hydration-warnings.ts#L41) | Unresolved argument of vue#createSSRApp |
| 35 | `VUE-005` | [packages/design/narduk-charts/src/ssr.test.ts:41](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-charts/src/ssr.test.ts#L41) | Unresolved argument of vue#createSSRApp |
| 36 | `VUE-005` | [packages/design/narduk-maps/lab/main.ts:5](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-maps/lab/main.ts#L5) | Unresolved argument of vue#createApp |
| 37 | `VUE-005` | [packages/design/narduk-shell/test/Formatters.card.ssr.test.ts:33](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/Formatters.card.ssr.test.ts#L33) | Unresolved argument of vue#createSSRApp |
| 38 | `VUE-005` | [packages/design/narduk-shell/test/NeCollectionTable.ssr.test.ts:266](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeCollectionTable.ssr.test.ts#L266) | Unresolved argument of vue#createSSRApp |
| 39 | `VUE-005` | [packages/design/narduk-shell/test/NeConfirmDialog.ssr.test.ts:37](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeConfirmDialog.ssr.test.ts#L37) | Unresolved argument of vue#createSSRApp |
| 40 | `VUE-005` | [packages/design/narduk-shell/test/NeConfirmDialog.ssr.test.ts:54](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeConfirmDialog.ssr.test.ts#L54) | Unresolved argument of vue#createSSRApp |
| 41 | `VUE-005` | [packages/design/narduk-shell/test/NeConfirmDialog.ssr.test.ts:70](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeConfirmDialog.ssr.test.ts#L70) | Unresolved argument of vue#createSSRApp |
| 42 | `VUE-005` | [packages/design/narduk-shell/test/NeFormSection.ssr.test.ts:30](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeFormSection.ssr.test.ts#L30) | Unresolved argument of vue#createSSRApp |
| 43 | `VUE-005` | [packages/design/narduk-shell/test/NeKpiTile.ssr.test.ts:36](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeKpiTile.ssr.test.ts#L36) | Unresolved argument of vue#createSSRApp |
| 44 | `VUE-005` | [packages/design/narduk-shell/test/NeStatusBadge.ssr.test.ts:32](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeStatusBadge.ssr.test.ts#L32) | Unresolved argument of vue#createSSRApp |
| 45 | `VUE-005` | [packages/design/narduk-shell/test/design-cards.test.ts:118](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/design-cards.test.ts#L118) | Unresolved argument of vue#createSSRApp |
| 46 | `VUE-005` | [packages/design/narduk-shell/test/ssr.test.ts:58](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/ssr.test.ts#L58) | Unresolved argument of vue#createSSRApp |
| 47 | `VUE-005` | [packages/design/narduk-shell/test/support/ssr-app.ts:11](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/support/ssr-app.ts#L11) | Unresolved argument of vue#createSSRApp |
| 48 | `VUE-005` | [packages/design/narduk-shell/test/use-reduced-motion.ssr.test.ts:18](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/use-reduced-motion.ssr.test.ts#L18) | Unresolved argument of vue#createSSRApp |
| 49 | `VUE-005` | [packages/design/narduk-ui/tests/ssr.test.ts:31](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-ui/tests/ssr.test.ts#L31) | Unresolved argument of vue#createSSRApp |
| 50 | `VUE-005` | [packages/modules/narduk-auth/tests/fixtures/auth-component-harness.ts:225](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-auth/tests/fixtures/auth-component-harness.ts#L225) | Unresolved argument of vue#createSSRApp |
| 51 | `VUE-005` | [packages/modules/narduk-core/tests/app-image.test.ts:59](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/app-image.test.ts#L59) | Unresolved argument of vue#createSSRApp |
| 52 | `VUE-005` | [packages/modules/narduk-core/tests/app-snap-strip.test.ts:130](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/app-snap-strip.test.ts#L130) | Unresolved argument of vue#createSSRApp |
| 53 | `VUE-005` | [packages/modules/narduk-core/tests/media-query-download.test.ts:49](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/media-query-download.test.ts#L49) | Unresolved argument of vue#createSSRApp |
| 54 | `VUE-005` | [packages/modules/narduk-core/tests/preferences-state.test.ts:74](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/preferences-state.test.ts#L74) | Unresolved argument of vue#createSSRApp |
| 55 | `VUE-005` | [packages/modules/narduk-core/tests/preferences-state.test.ts:88](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/preferences-state.test.ts#L88) | Unresolved argument of vue#createSSRApp |
| 56 | `VUE-005` | [packages/modules/narduk-core/tests/stored-state.test.ts:154](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/stored-state.test.ts#L154) | Unresolved argument of vue#createSSRApp |
| 57 | `VUE-005` | [packages/modules/narduk-core/tests/stored-state.test.ts:160](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/stored-state.test.ts#L160) | Unresolved argument of vue#createSSRApp |
| 58 | `VUE-005` | [packages/modules/narduk-core/tests/stored-state.test.ts:165](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/stored-state.test.ts#L165) | Unresolved argument of vue#createSSRApp |
| 59 | `VUE-005` | [packages/modules/narduk-core/tests/use-live-product.test.ts:64](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-live-product.test.ts#L64) | Unresolved argument of vue#createApp |
| 60 | `VUE-005` | [packages/modules/narduk-core/tests/use-live-product.test.ts:107](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-live-product.test.ts#L107) | Unresolved argument of vue#createSSRApp |
| 61 | `VUE-005` | [packages/modules/narduk-core/tests/use-live-product.test.ts:120](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-live-product.test.ts#L120) | Unresolved argument of vue#createSSRApp |
| 62 | `VUE-005` | [packages/modules/narduk-core/tests/use-ssr-now.test.ts:61](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-ssr-now.test.ts#L61) | Unresolved argument of vue#createSSRApp |
| 63 | `VUE-005` | [packages/modules/narduk-core/tests/use-ssr-now.test.ts:114](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-ssr-now.test.ts#L114) | Unresolved argument of vue#createSSRApp |
| 64 | `VUE-005` | [packages/modules/narduk-core/tests/use-ssr-now.test.ts:142](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-ssr-now.test.ts#L142) | Unresolved argument of vue#createSSRApp |
| 65 | `VUE-005` | [packages/modules/narduk-core/tests/use-ssr-now.test.ts:157](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-ssr-now.test.ts#L157) | Unresolved argument of vue#createApp |
| 66 | `VUE-005` | [packages/modules/narduk-core/tests/use-ssr-now.test.ts:183](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-ssr-now.test.ts#L183) | Unresolved argument of vue#createApp |
| 67 | `VUE-005` | [packages/modules/narduk-core/tests/use-ssr-now.test.ts:212](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-ssr-now.test.ts#L212) | Unresolved argument of vue#createApp |
| 68 | `VUE-005` | [packages/modules/narduk-core/tests/use-ssr-now.test.ts:228](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-ssr-now.test.ts#L228) | Unresolved argument of vue#createApp |
| 69 | `VUE-005` | [packages/modules/narduk-core/tests/use-ssr-now.test.ts:242](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/tests/use-ssr-now.test.ts#L242) | Unresolved argument of vue#createApp |
| 70 | `VUE-005` | [packages/modules/narduk-mapkit-nuxt/test/app-map-kit-ssr.test.ts:55](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit-nuxt/test/app-map-kit-ssr.test.ts#L55) | Unresolved argument of vue#createSSRApp |
| 71 | `VUE-005` | [packages/modules/narduk-mapkit-nuxt/test/app-map-kit-ssr.test.ts:63](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit-nuxt/test/app-map-kit-ssr.test.ts#L63) | Unresolved argument of vue#createSSRApp |
| 72 | `VUE-005` | [packages/modules/narduk-mapkit-nuxt/test/app-map-kit-ssr.test.ts:83](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit-nuxt/test/app-map-kit-ssr.test.ts#L83) | Unresolved argument of vue#createSSRApp |
| 73 | `VUE-005` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:31](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L31) | Unresolved argument of vue#createSSRApp |
| 74 | `VUE-005` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:46](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L46) | Unresolved argument of vue#createSSRApp |
| 75 | `VUE-005` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:55](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L55) | Unresolved argument of vue#createSSRApp |
| 76 | `VUE-005` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:114](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L114) | Unresolved argument of vue#createSSRApp |
| 77 | `VUE-005` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:168](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L168) | Unresolved argument of vue#createSSRApp |
| 78 | `VUE-005` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:177](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L177) | Unresolved argument of vue#createSSRApp |
| 79 | `VUE-007` | [packages/design/narduk-shell/test/NeAppShell.ssr.test.ts:48](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeAppShell.ssr.test.ts#L48) | Unresolved argument of vue#createSSRApp |
| 80 | `VUE-007` | [packages/design/narduk-shell/test/NeBottomTabBar.ssr.test.ts:30](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeBottomTabBar.ssr.test.ts#L30) | Unresolved argument of vue#createSSRApp |
| 81 | `VUE-007` | [packages/design/narduk-shell/test/NeCollectionTable.ssr.test.ts:57](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeCollectionTable.ssr.test.ts#L57) | Unresolved argument of vue#createSSRApp |
| 82 | `VUE-007` | [packages/design/narduk-shell/test/NeCollectionTable.ssr.test.ts:266](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeCollectionTable.ssr.test.ts#L266) | Unresolved argument of vue#createSSRApp |
| 83 | `VUE-007` | [packages/design/narduk-shell/test/NeCollectionTable.weight.test.ts:50](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeCollectionTable.weight.test.ts#L50) | Unresolved argument of vue#createSSRApp |
| 84 | `VUE-007` | [packages/design/narduk-shell/test/NeCommandPaletteTrigger.ssr.test.ts:29](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeCommandPaletteTrigger.ssr.test.ts#L29) | Unresolved argument of vue#createSSRApp |
| 85 | `VUE-007` | [packages/design/narduk-shell/test/NeCommandPaletteTrigger.ssr.test.ts:35](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeCommandPaletteTrigger.ssr.test.ts#L35) | Unresolved argument of vue#createSSRApp |
| 86 | `VUE-007` | [packages/design/narduk-shell/test/NeCta.ssr.test.ts:35](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeCta.ssr.test.ts#L35) | Unresolved argument of vue#createSSRApp |
| 87 | `VUE-007` | [packages/design/narduk-shell/test/NeFeatureGrid.ssr.test.ts:35](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeFeatureGrid.ssr.test.ts#L35) | Unresolved argument of vue#createSSRApp |
| 88 | `VUE-007` | [packages/design/narduk-shell/test/NeHero.ssr.test.ts:39](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeHero.ssr.test.ts#L39) | Unresolved argument of vue#createSSRApp |
| 89 | `VUE-007` | [packages/design/narduk-shell/test/NePager.ssr.test.ts:87](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NePager.ssr.test.ts#L87) | Unresolved argument of vue#createSSRApp |
| 90 | `VUE-007` | [packages/design/narduk-shell/test/NeSettle.ssr.test.ts:13](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeSettle.ssr.test.ts#L13) | Unresolved argument of vue#createSSRApp |
| 91 | `VUE-007` | [packages/design/narduk-shell/test/NeStatementHero.ssr.test.ts:22](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeStatementHero.ssr.test.ts#L22) | Unresolved argument of vue#createSSRApp |
| 92 | `VUE-007` | [packages/design/narduk-shell/test/NeTabs.ssr.test.ts:28](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeTabs.ssr.test.ts#L28) | Unresolved argument of vue#createSSRApp |
| 93 | `VUE-007` | [packages/design/narduk-shell/test/NeTabs.ssr.test.ts:74](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeTabs.ssr.test.ts#L74) | Unresolved argument of vue#createSSRApp |
| 94 | `VUE-007` | [packages/design/narduk-shell/test/NeTimelineHero.ssr.test.ts:26](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/NeTimelineHero.ssr.test.ts#L26) | Unresolved argument of vue#createSSRApp |
| 95 | `VUE-007` | [packages/design/narduk-shell/test/design-cards.test.ts:118](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/design-cards.test.ts#L118) | Unresolved argument of vue#createSSRApp |
| 96 | `VUE-007` | [packages/design/narduk-shell/test/support/ssr-app.ts:11](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/test/support/ssr-app.ts#L11) | Unresolved argument of vue#createSSRApp |
| 97 | `VUE-007` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:31](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L31) | Unresolved argument of vue#createSSRApp |
| 98 | `VUE-007` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:46](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L46) | Unresolved argument of vue#createSSRApp |
| 99 | `VUE-007` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:55](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L55) | Unresolved argument of vue#createSSRApp |
| 100 | `VUE-007` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:114](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L114) | Unresolved argument of vue#createSSRApp |
| 101 | `VUE-007` | [packages/tooling/narduk-testkit/tests/vue-test-env.test.ts:169](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/tooling/narduk-testkit/tests/vue-test-env.test.ts#L169) | Unresolved argument of vue#createSSRApp |
| 102 | `VUE-010` | [packages/design/narduk-shell/src/runtime/composables/use-reduced-motion.ts:31](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/design/narduk-shell/src/runtime/composables/use-reduced-motion.ts#L31) | Unresolved argument of vue#readonly |
| 103 | `VUE-010` | [packages/modules/narduk-core/runtime/app/composables/useCurrentLocation.ts:186](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/composables/useCurrentLocation.ts#L186) | Unresolved argument of vue#readonly |
| 104 | `VUE-010` | [packages/modules/narduk-core/runtime/app/composables/useCurrentLocation.ts:187](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/composables/useCurrentLocation.ts#L187) | Unresolved argument of vue#readonly |
| 105 | `VUE-010` | [packages/modules/narduk-core/runtime/app/composables/useCurrentLocation.ts:188](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/composables/useCurrentLocation.ts#L188) | Unresolved argument of vue#readonly |
| 106 | `VUE-010` | [packages/modules/narduk-core/runtime/app/composables/useRefCountedSubscription.ts:59](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/composables/useRefCountedSubscription.ts#L59) | Unresolved argument of vue#reactive |
| 107 | `VUE-010` | [packages/modules/narduk-core/runtime/app/media-query.ts:72](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/media-query.ts#L72) | Unresolved argument of vue#readonly |
| 108 | `VUE-010` | [packages/modules/narduk-core/runtime/app/share.ts:198](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/share.ts#L198) | Unresolved argument of vue#readonly |
| 109 | `VUE-010` | [packages/modules/narduk-core/runtime/app/share.ts:199](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/share.ts#L199) | Unresolved argument of vue#readonly |
| 110 | `VUE-010` | [packages/modules/narduk-core/runtime/app/utils/liveProduct.ts:178](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/utils/liveProduct.ts#L178) | Unresolved argument of vue#readonly |
| 111 | `VUE-010` | [packages/modules/narduk-core/runtime/app/utils/liveProduct.ts:179](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/utils/liveProduct.ts#L179) | Unresolved argument of vue#readonly |
| 112 | `VUE-010` | [packages/modules/narduk-core/runtime/app/utils/liveProduct.ts:180](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/utils/liveProduct.ts#L180) | Unresolved argument of vue#readonly |
| 113 | `VUE-010` | [packages/modules/narduk-core/runtime/app/utils/liveProduct.ts:183](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/utils/liveProduct.ts#L183) | Unresolved argument of vue#readonly |
| 114 | `VUE-010` | [packages/modules/narduk-core/runtime/app/utils/sharedClock.ts:99](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/utils/sharedClock.ts#L99) | Unresolved argument of vue#readonly |
| 115 | `VUE-010` | [packages/modules/narduk-core/runtime/app/utils/ssrNowClock.ts:54](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-core/runtime/app/utils/ssrNowClock.ts#L54) | Unresolved argument of vue#readonly |
| 116 | `VUE-010` | [packages/modules/narduk-mapkit-nuxt/src/runtime/composables/useMapKit.ts:34](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit-nuxt/src/runtime/composables/useMapKit.ts#L34) | Unresolved argument of vue#readonly |
| 117 | `VUE-010` | [packages/modules/narduk-mapkit-nuxt/src/runtime/composables/useMapKit.ts:35](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit-nuxt/src/runtime/composables/useMapKit.ts#L35) | Unresolved argument of vue#readonly |
| 118 | `VUE-010` | [packages/modules/narduk-mapkit/dist/nuxt/runtime/composables/useMapKit.js:71](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit/dist/nuxt/runtime/composables/useMapKit.js#L71) | Unresolved argument of vue#readonly |
| 119 | `VUE-010` | [packages/modules/narduk-mapkit/dist/nuxt/runtime/composables/useMapKit.js:72](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit/dist/nuxt/runtime/composables/useMapKit.js#L72) | Unresolved argument of vue#readonly |
| 120 | `VUE-010` | [packages/modules/narduk-mapkit/dist/nuxt/runtime/composables/useMapKit.js:73](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit/dist/nuxt/runtime/composables/useMapKit.js#L73) | Unresolved argument of vue#readonly |
| 121 | `VUE-010` | [packages/modules/narduk-mapkit/src/nuxt/runtime/composables/useMapKit.ts:96](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit/src/nuxt/runtime/composables/useMapKit.ts#L96) | Unresolved argument of vue#readonly |
| 122 | `VUE-010` | [packages/modules/narduk-mapkit/src/nuxt/runtime/composables/useMapKit.ts:97](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit/src/nuxt/runtime/composables/useMapKit.ts#L97) | Unresolved argument of vue#readonly |
| 123 | `VUE-010` | [packages/modules/narduk-mapkit/src/nuxt/runtime/composables/useMapKit.ts:98](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-mapkit/src/nuxt/runtime/composables/useMapKit.ts#L98) | Unresolved argument of vue#readonly |
| 124 | `ZOD-027` | [packages/contracts/narduk-platform/src/list-query.ts:271](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/contracts/narduk-platform/src/list-query.ts#L271) | A condition decides whether zod#z.object runs |
| 125 | `ZOD-027` | [packages/contracts/narduk-platform/src/list-query.ts:271](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/contracts/narduk-platform/src/list-query.ts#L271) | A condition decides whether zod#z.object runs |
| 126 | `ZOD-056` | [packages/modules/narduk-auth/app/internal/auth-card-actions.ts:83](https://github.com/narduk-enterprises/narduk-libs/blob/047968c83552e76f6079df2532083b256552f1f3/packages/modules/narduk-auth/app/internal/auth-card-actions.ts#L83) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.11 | 0 | 0 | 0 | 1,548 |
| `zod` | 4.6.6 | 0 | 538 | 3 | 0 |
| `vue` | 3.5.42 | 0 | 317 | 99 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 61 | 4 | 0 |
| `nuxt` | 4.5.2 | 0 | 8 | 9 | 1 |
| `@supabase/supabase-js` | 2.110.1 | 0 | 5 | 11 | 0 |
| `playwright` | 1.61.1 | 0 | 12 | 0 | 1 |
| `jose` | 6.2.3 | 0 | 3 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **944** | **126** | **1,550** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 40 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 19 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 3 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 0 | 8 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 1 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 6 | 1 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-003`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L839-L840) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-004`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L843-L845) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 7 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 5 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 5 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 4 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 171 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 645 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 148 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 508 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 13 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 63 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 97 | 7 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 57 | 47 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 23 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 23 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 44 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 62 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 34 | 22 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 7 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 148 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 42 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 32 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 300 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.7 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `nuxt`, so their rules did not run.
- **No rule pack.** 114 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apple/mapkit-loader`, `@changesets/cli`, `@changesets/get-release-plan`, `@cloudflare/workers-oauth-provider`, `@cloudflare/workers-types`, `@eslint-community/eslint-plugin-eslint-comments`, `@histoire/plugin-vue`, `@iconify-json/lucide`, `@mapbox/vector-tile`, `@nuxt/eslint`, `@nuxt/eslint-plugin`, `@nuxt/fonts`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxtjs/color-mode`, `@nuxtjs/robots`, `@nuxtjs/sitemap`, `@opentelemetry/api-logs`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@pinia/nuxt`, `@playwright/test`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@size-limit/file`, `@supabase/auth-js`, `@tailwindcss/vite`, `@takumi-rs/core`, `@takumi-rs/wasm`, `@types/apple-mapkit`, `@types/better-sqlite3`, `@types/node`, `@types/semver`, `@typescript-eslint/parser`, `@typescript-eslint/rule-tester`, `@typescript-eslint/utils`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `@vue/compiler-dom`, `@vue/devtools-api`, `@vue/server-renderer`, `@vue/test-utils`, `bcryptjs`, `better-sqlite3`, `consola`, `defu`, `drizzle-kit`, `embedded-postgres`, `eslint`, `eslint-config-prettier`, `eslint-plugin-better-tailwindcss`, `eslint-plugin-import-x`, `eslint-plugin-no-only-tests`, `eslint-plugin-perfectionist`, `eslint-plugin-pinia`, `eslint-plugin-playwright`, `eslint-plugin-promise`, `eslint-plugin-regexp`, `eslint-plugin-security`, `eslint-plugin-sonarjs`, `eslint-plugin-unicorn`, `eslint-plugin-vue`, `eslint-plugin-vuejs-accessibility`, `h3`, `happy-dom`, `histoire`, `hookable`, `jsonc-parser`, `maplibre-gl`, `miniflare`, `nitropack`, `nuxt-auth-utils`, `nuxt-link-checker`, `nuxt-og-image`, `nuxt-schema-org`, `nuxt-security`, `nuxt-seo-utils`, `nuxt-site-config`, `ofetch`, `ohash`, `parse5`, `pbf`, `pinia`, `pmtiles`, `postcss`, `postgres`, `posthog-js`, `prettier`, `publint`, `semver`, `sharp`, `size-limit`, `stylelint`, `tsup`, `turbo`, `typescript`, `typescript-eslint`, `ufo`, `undici`, `unhead`, `vite-plugin-dts`, `vue-eslint-parser`, `vue-router`, `vue-tsc`, `web-vitals`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/narduk-enterprises/narduk-libs.git
cd narduk-libs
git checkout 047968c83552e76f6079df2532083b256552f1f3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
