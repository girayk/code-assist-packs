# components-web-app/cwa-nuxt-module

The scan reported no problems. 76 of the 4,296 checks stayed open.

| | |
|---|---|
| Project | [components-web-app/cwa-nuxt-module](https://github.com/components-web-app/cwa-nuxt-module), "Components Web Apps Nuxt Module. UI for creating component-driven web apps with the API Components Bundle" |
| Commit | [`bcf6255`](https://github.com/components-web-app/cwa-nuxt-module/tree/bcf625552eafb0e558d9ecfc19e61d330680195d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,078 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,296 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,216 | The code follows the rule |
| Open | 76 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **4,296** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [components-web-app__cwa-nuxt-module.csv.gz](components-web-app__cwa-nuxt-module.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 64 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| **Total** | **76** | |

<details>
<summary>All 76 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VUE-005` | [src/runtime/admin/resource-stack-manager.ts:500](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/resource-stack-manager.ts#L500) | Unresolved argument of vue#createApp |
| 2 | `VUE-005` | [src/runtime/admin/toaster.ts:31](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/toaster.ts#L31) | Unresolved argument of vue#createApp |
| 3 | `VUE-005` | [src/runtime/composables/cwa-manager-panel.spec.ts:108](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/composables/cwa-manager-panel.spec.ts#L108) | Unresolved argument of vue#createSSRApp |
| 4 | `VUE-005` | [src/runtime/composables/cwa-screen.spec.ts:109](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/composables/cwa-screen.spec.ts#L109) | Unresolved argument of vue#createSSRApp |
| 5 | `VUE-005` | [src/runtime/composables/cwa-screen.spec.ts:117](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/composables/cwa-screen.spec.ts#L117) | Unresolved argument of vue#createSSRApp |
| 6 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:24](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L24) | Unresolved argument of vue#createSSRApp |
| 7 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:43](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L43) | Unresolved argument of vue#createSSRApp |
| 8 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:86](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L86) | Unresolved argument of vue#createSSRApp |
| 9 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:94](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L94) | Unresolved argument of vue#createSSRApp |
| 10 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:97](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L97) | Unresolved argument of vue#createSSRApp |
| 11 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:109](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L109) | Unresolved argument of vue#createApp |
| 12 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:119](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L119) | Unresolved argument of vue#createSSRApp |
| 13 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:128](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L128) | Unresolved argument of vue#createApp |
| 14 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:146](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L146) | Unresolved argument of vue#createApp |
| 15 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:177](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L177) | Unresolved argument of vue#createSSRApp |
| 16 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:193](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L193) | Unresolved argument of vue#createSSRApp |
| 17 | `VUE-005` | [src/runtime/directives/cwa-html.spec.ts:226](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/directives/cwa-html.spec.ts#L226) | Unresolved argument of vue#createApp |
| 18 | `VUE-005` | [src/runtime/templates/components/core/ResourceLoader.missing.spec.ts:31](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/core/ResourceLoader.missing.spec.ts#L31) | Unresolved argument of vue#createSSRApp |
| 19 | `VUE-005` | [src/runtime/templates/components/core/ResourceLoader.spec.ts:548](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/core/ResourceLoader.spec.ts#L548) | Unresolved argument of vue#createSSRApp |
| 20 | `VUE-005` | [src/runtime/templates/components/main/auth/\_parts/LoginPage.spec.ts:10](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/main/auth/_parts/LoginPage.spec.ts#L10) | Unresolved argument of vue#createSSRApp |
| 21 | `VUE-005` | [src/runtime/templates/components/ui/Input.spec.ts:219](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/ui/Input.spec.ts#L219) | Unresolved argument of vue#createSSRApp |
| 22 | `VUE-005` | [test/integration/unique-ids.spec.ts:37](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/test/integration/unique-ids.spec.ts#L37) | Unresolved argument of vue#createApp |
| 23 | `VUE-007` | [src/runtime/composables/cwa-html-content.ts:61](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/composables/cwa-html-content.ts#L61) | Unresolved argument of vue#createApp |
| 24 | `VUE-008` | [src/runtime/admin/admin.ts:82](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/admin.ts#L82) | Unresolved argument of vue#watch |
| 25 | `VUE-008` | [src/runtime/admin/editing/manageable-instances.spec.ts:98](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/editing/manageable-instances.spec.ts#L98) | Unresolved argument of vue#watch |
| 26 | `VUE-008` | [src/runtime/admin/editing/manageable-instances.spec.ts:119](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/editing/manageable-instances.spec.ts#L119) | Unresolved argument of vue#watch |
| 27 | `VUE-008` | [src/runtime/admin/editing/manageable-instances.spec.ts:131](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/editing/manageable-instances.spec.ts#L131) | Unresolved argument of vue#watch |
| 28 | `VUE-008` | [src/runtime/admin/manageable-resource.ts:61](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/manageable-resource.ts#L61) | Unresolved argument of vue#watch |
| 29 | `VUE-008` | [src/runtime/admin/resource-stack-manager.ts:74](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/resource-stack-manager.ts#L74) | Unresolved argument of vue#watch |
| 30 | `VUE-008` | [src/runtime/admin/resource-stack-manager.ts:75](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/resource-stack-manager.ts#L75) | Unresolved argument of vue#watch |
| 31 | `VUE-008` | [src/runtime/admin/resource-stack-manager.ts:76](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/resource-stack-manager.ts#L76) | Unresolved argument of vue#watch |
| 32 | `VUE-008` | [src/runtime/api/mercure/mercure-client.ts:324](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/api/mercure/mercure-client.ts#L324) | A condition decides whether vue#watch runs |
| 33 | `VUE-008` | [src/runtime/composables/cwa-collection-plugin.ts:92](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/composables/cwa-collection-plugin.ts#L92) | A condition decides whether vue#watch runs |
| 34 | `VUE-009` | [src/layer/\_composables/useItemPage.ts:414](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/layer/_composables/useItemPage.ts#L414) | A condition decides whether vue#computed runs |
| 35 | `VUE-009` | [src/layer/\_composables/useItemPage.ts:417](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/layer/_composables/useItemPage.ts#L417) | A condition decides whether vue#computed runs |
| 36 | `VUE-009` | [src/layer/\_composables/useItemPage.ts:430](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/layer/_composables/useItemPage.ts#L430) | A condition decides whether vue#computed runs |
| 37 | `VUE-009` | [src/layer/\_composables/useItemPage.ts:437](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/layer/_composables/useItemPage.ts#L437) | A condition decides whether vue#computed runs |
| 38 | `VUE-009` | [src/layer/\_composables/useSiteSettingsForm.ts:184](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/layer/_composables/useSiteSettingsForm.ts#L184) | A condition decides whether vue#computed runs |
| 39 | `VUE-009` | [src/layer/\_composables/useSiteSettingsForm.ts:192](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/layer/_composables/useSiteSettingsForm.ts#L192) | A condition decides whether vue#computed runs |
| 40 | `VUE-009` | [src/layer/\_composables/useSiteSettingsForm.ts:196](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/layer/_composables/useSiteSettingsForm.ts#L196) | A condition decides whether vue#computed runs |
| 41 | `VUE-009` | [src/runtime/composables/cwa-resource-model.ts:460](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/composables/cwa-resource-model.ts#L460) | A condition decides whether vue#computed runs |
| 42 | `VUE-009` | [src/runtime/composables/cwa-resource-model.ts:468](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/composables/cwa-resource-model.ts#L468) | A condition decides whether vue#computed runs |
| 43 | `VUE-009` | [src/runtime/composables/cwa-resource-upload.spec.ts:211](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/composables/cwa-resource-upload.spec.ts#L211) | Unresolved argument of vue#computed |
| 44 | `VUE-009` | [src/runtime/templates/components/main/\_parts/component-group-positions.spec.ts:348](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/main/_parts/component-group-positions.spec.ts#L348) | Unresolved argument of vue#computed |
| 45 | `VUE-009` | [src/runtime/templates/components/main/admin/resource-manager/\_parts/ComponentFocus.spec.ts:88](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/main/admin/resource-manager/_parts/ComponentFocus.spec.ts#L88) | A condition decides whether vue#computed runs |
| 46 | `VUE-010` | [src/layer/\_composables/useItemPage.spec.ts:737](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/layer/_composables/useItemPage.spec.ts#L737) | Unresolved argument of vue#reactive |
| 47 | `VUE-010` | [src/runtime/admin/clone/clone-mode.ts:123](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/clone/clone-mode.ts#L123) | Unresolved argument of vue#shallowReadonly |
| 48 | `VUE-010` | [src/runtime/admin/clone/clone-mode.ts:124](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/clone/clone-mode.ts#L124) | Unresolved argument of vue#shallowReadonly |
| 49 | `VUE-010` | [src/runtime/admin/clone/clone-mode.ts:125](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/clone/clone-mode.ts#L125) | Unresolved argument of vue#shallowReadonly |
| 50 | `VUE-010` | [src/runtime/admin/editing/inline-editors.ts:36](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/editing/inline-editors.ts#L36) | Unresolved argument of vue#shallowReactive |
| 51 | `VUE-010` | [src/runtime/admin/editing/manageable-instances.ts:11](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/editing/manageable-instances.ts#L11) | Unresolved argument of vue#shallowReactive |
| 52 | `VUE-010` | [src/runtime/admin/realtime/presence-flags.ts:7](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/realtime/presence-flags.ts#L7) | Unresolved argument of vue#shallowReactive |
| 53 | `VUE-010` | [src/runtime/admin/realtime/presence.spec.ts:48](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/realtime/presence.spec.ts#L48) | Unresolved argument of vue#reactive |
| 54 | `VUE-010` | [src/runtime/admin/reorder/component-group-reorder.ts:215](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/reorder/component-group-reorder.ts#L215) | Unresolved argument of vue#shallowReactive |
| 55 | `VUE-010` | [src/runtime/admin/saving/held-uploads.ts:21](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/admin/saving/held-uploads.ts#L21) | Unresolved argument of vue#shallowReactive |
| 56 | `VUE-010` | [src/runtime/resources/keyed-queue.ts:11](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/resources/keyed-queue.ts#L11) | Unresolved argument of vue#shallowReactive |
| 57 | `VUE-010` | [src/runtime/resources/model-editors.ts:96](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/resources/model-editors.ts#L96) | Unresolved argument of vue#shallowReactive |
| 58 | `VUE-010` | [src/runtime/resources/resources-manager.ts:77](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/resources/resources-manager.ts#L77) | Unresolved argument of vue#shallowReactive |
| 59 | `VUE-010` | [src/runtime/resources/resources-manager.ts:80](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/resources/resources-manager.ts#L80) | Unresolved argument of vue#shallowReactive |
| 60 | `VUE-010` | [src/runtime/resources/resources-manager.ts:82](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/resources/resources-manager.ts#L82) | Unresolved argument of vue#shallowReactive |
| 61 | `VUE-010` | [src/runtime/storage/storage.ts:50](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/storage.ts#L50) | Unresolved argument of vue#reactive |
| 62 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:36](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L36) | Unresolved argument of vue#reactive |
| 63 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:101](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L101) | Unresolved argument of vue#reactive |
| 64 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:102](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L102) | Unresolved argument of vue#reactive |
| 65 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:103](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L103) | Unresolved argument of vue#reactive |
| 66 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:276](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L276) | Unresolved argument of vue#reactive |
| 67 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:277](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L277) | Unresolved argument of vue#reactive |
| 68 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:500](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L500) | Unresolved argument of vue#reactive |
| 69 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:501](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L501) | Unresolved argument of vue#reactive |
| 70 | `VUE-010` | [src/runtime/storage/stores/fetcher/actions.spec.ts:502](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/storage/stores/fetcher/actions.spec.ts#L502) | Unresolved argument of vue#reactive |
| 71 | `VUE-010` | [src/runtime/templates/components/core/admin/held-back-by-parent.spec.ts:9](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/core/admin/held-back-by-parent.spec.ts#L9) | Unresolved argument of vue#reactive |
| 72 | `VUE-010` | [src/runtime/templates/components/core/admin/page-delete-action.spec.ts:26](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/core/admin/page-delete-action.spec.ts#L26) | Unresolved argument of vue#reactive |
| 73 | `VUE-010` | [src/runtime/templates/components/core/admin/page-depths.spec.ts:9](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/core/admin/page-depths.spec.ts#L9) | Unresolved argument of vue#reactive |
| 74 | `VUE-010` | [src/runtime/templates/components/core/admin/page-details-options.spec.ts:53](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/core/admin/page-details-options.spec.ts#L53) | Unresolved argument of vue#reactive |
| 75 | `VUE-010` | [src/runtime/templates/components/core/admin/route-defaults.spec.ts:11](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/core/admin/route-defaults.spec.ts#L11) | Unresolved argument of vue#reactive |
| 76 | `VUE-010` | [src/runtime/templates/components/main/admin/header/Header.spec.ts:175](https://github.com/components-web-app/cwa-nuxt-module/blob/bcf625552eafb0e558d9ecfc19e61d330680195d/src/runtime/templates/components/main/admin/header/Header.spec.ts#L175) | Unresolved argument of vue#reactive |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 2,988 | 0 | 1 |
| `vue` | 3.5.48 | 0 | 1,223 | 76 | 0 |
| `nuxt` | 4.7.1 | 0 | 5 | 0 | 3 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4,216** | **76** | **4** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 0 | 0 | 2 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 1 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 1 | 0 | 0 |
| [`NUXT-008`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/pages/runtime/composables.ts#L69-L74) | 0 | 2 | 0 | 0 |
| [`NUXT-011`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/manifest.ts#L74-L78) | 0 | 1 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 985 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 855 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 322 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 651 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 175 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 49 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 27 | 22 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 19 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 1 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 80 | 10 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 778 | 12 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 257 | 31 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 80 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cwa/nuxt-tiptap`, `@eslint/eslintrc`, `@eslint/js`, `@headlessui/vue`, `@heroicons/vue`, `@iconify-json/lucide`, `@internationalized/date`, `@nuxt/eslint-config`, `@nuxt/image`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxtjs/robots`, `@nuxtjs/seo`, `@nuxtjs/sitemap`, `@oxc-minify/binding-darwin-arm64`, `@oxc-parser/binding-darwin-arm64`, `@oxc-transform/binding-darwin-arm64`, `@pinia/nuxt`, `@pinia/testing`, `@playwright/test`, `@resvg/resvg-js`, `@stryker-mutator/core`, `@stryker-mutator/vitest-runner`, `@tailwindcss/forms`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/lodash-es`, `@types/object-hash`, `@vite-pwa/nuxt`, `@vitest/coverage-v8`, `@vue/test-utils`, `@vueuse/core`, `concurrently`, `consola`, `cookie`, `dayjs`, `defu`, `del-cli`, `eslint`, `fast-xml-parser`, `globby`, `h3`, `happy-dom`, `jiti`, `jwt-decode`, `lodash-es`, `markdown-it`, `mitt`, `nuxt-link-checker`, `nuxt-og-image`, `nuxt-schema-org`, `nuxt-seo-utils`, `nuxt-site-config`, `nuxt-svgo`, `ofetch`, `parse5-sax-parser`, `pathe`, `pinia`, `playwright-core`, `postcss`, `postcss-cli`, `reka-ui`, `satori`, `scule`, `set-cookie-parser`, `slugify`, `typescript`, `ufo`, `unbuild`, `uqr`, `uuid`, `vite-tsconfig-paths`, `vitest-axe`, `vitest-environment-nuxt`, `vue-tsc`, `vuejs-confirm-dialog`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/components-web-app/cwa-nuxt-module.git
cd cwa-nuxt-module
git checkout bcf625552eafb0e558d9ecfc19e61d330680195d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
