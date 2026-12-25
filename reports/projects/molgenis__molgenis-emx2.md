# molgenis/molgenis-emx2

The scan reported no problems. 62 of the 388 checks stayed open.

| | |
|---|---|
| Project | [molgenis/molgenis-emx2](https://github.com/molgenis/molgenis-emx2) |
| Commit | [`791bb20`](https://github.com/molgenis/molgenis-emx2/tree/791bb20637955662494c8bef45ee3dba2c65c2a2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 640 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 388 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 184 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 142 | The rule does not concern this place or the installed version |
| **Total** | **388** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [molgenis__molgenis-emx2.csv](molgenis__molgenis-emx2.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 19 | It is added in a way that the source does not show completely. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-002` | [apps/tailwind-components/app/composables/useSchemaPermissions.ts:18](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useSchemaPermissions.ts#L18) | Unresolved argument of nuxt/app#useAsyncData |
| 2 | `NUXT-004` | [apps/tailwind-components/tests/vitest/composables/useSchemaPermissions.test.ts:53](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/tests/vitest/composables/useSchemaPermissions.test.ts#L53) | Unresolved argument of nuxt/app#useState |
| 3 | `NUXT-006` | [apps/catalogue/app/composables/fetchMetadata.ts:28](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/catalogue/app/composables/fetchMetadata.ts#L28) | A condition decides whether #app#createError runs |
| 4 | `NUXT-006` | [apps/tailwind-components/app/composables/fetchTableData.ts:67](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/fetchTableData.ts#L67) | A condition decides whether nuxt/app#createError runs |
| 5 | `NUXT-006` | [apps/tailwind-components/app/composables/fetchTableMetadata.ts:18](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/fetchTableMetadata.ts#L18) | A condition decides whether nuxt/app#createError runs |
| 6 | `VUE-005` | [apps/aggregates/src/main.ts:8](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/aggregates/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 7 | `VUE-005` | [apps/central/src/main.js:35](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/central/src/main.js#L35) | Unresolved argument of vue#createApp |
| 8 | `VUE-005` | [apps/cranio-provider/src/main.ts:8](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/cranio-provider/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 9 | `VUE-005` | [apps/cranio-public/src/main.ts:8](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/cranio-public/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 10 | `VUE-005` | [apps/directory/src/main.ts:24](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/directory/src/main.ts#L24) | Unresolved argument of vue#createApp |
| 11 | `VUE-005` | [apps/emx2-analytics/src/main.ts:5](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/emx2-analytics/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 12 | `VUE-005` | [apps/ern-genturis/src/main.ts:13](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/ern-genturis/src/main.ts#L13) | Unresolved argument of vue#createApp |
| 13 | `VUE-005` | [apps/ern-ithaca/src/main.ts:8](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/ern-ithaca/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 14 | `VUE-005` | [apps/ern-reconnet/src/main.ts:8](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/ern-reconnet/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 15 | `VUE-005` | [apps/ern-skin/src/main.ts:8](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/ern-skin/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 16 | `VUE-005` | [apps/helloworld/src/main.js:25](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/helloworld/src/main.js#L25) | Unresolved argument of vue#createApp |
| 17 | `VUE-005` | [apps/molgenis-viz/src/main.js:5](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/molgenis-viz/src/main.js#L5) | Unresolved argument of vue#createApp |
| 18 | `VUE-005` | [apps/nestor-public/src/main.ts:9](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/nestor-public/src/main.ts#L9) | Unresolved argument of vue#createApp |
| 19 | `VUE-005` | [apps/pages/src/main.js:31](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/pages/src/main.js#L31) | Unresolved argument of vue#createApp |
| 20 | `VUE-005` | [apps/projectmanager/src/main.js:30](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/projectmanager/src/main.js#L30) | Unresolved argument of vue#createApp |
| 21 | `VUE-005` | [apps/schema/src/main.js:22](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/schema/src/main.js#L22) | Unresolved argument of vue#createApp |
| 22 | `VUE-005` | [apps/settings/src/main.js:53](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/settings/src/main.js#L53) | Unresolved argument of vue#createApp |
| 23 | `VUE-005` | [apps/updownload/src/main.js:5](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/updownload/src/main.js#L5) | Unresolved argument of vue#createApp |
| 24 | `VUE-007` | [apps/aggregates/src/main.ts:9](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/aggregates/src/main.ts#L9) | Unresolved argument of vue#createApp |
| 25 | `VUE-007` | [apps/central/src/main.js:36](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/central/src/main.js#L36) | Unresolved argument of vue#createApp |
| 26 | `VUE-007` | [apps/cranio-provider/src/main.ts:9](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/cranio-provider/src/main.ts#L9) | Unresolved argument of vue#createApp |
| 27 | `VUE-007` | [apps/cranio-public/src/main.ts:9](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/cranio-public/src/main.ts#L9) | Unresolved argument of vue#createApp |
| 28 | `VUE-007` | [apps/directory/src/main.ts:26](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/directory/src/main.ts#L26) | Unresolved argument of vue#createApp |
| 29 | `VUE-007` | [apps/directory/src/main.ts:43](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/directory/src/main.ts#L43) | Unresolved argument of vue#createApp |
| 30 | `VUE-007` | [apps/ern-genturis/src/main.ts:30](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/ern-genturis/src/main.ts#L30) | Unresolved argument of vue#createApp |
| 31 | `VUE-007` | [apps/ern-ithaca/src/main.ts:9](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/ern-ithaca/src/main.ts#L9) | Unresolved argument of vue#createApp |
| 32 | `VUE-007` | [apps/ern-reconnet/src/main.ts:9](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/ern-reconnet/src/main.ts#L9) | Unresolved argument of vue#createApp |
| 33 | `VUE-007` | [apps/ern-skin/src/main.ts:9](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/ern-skin/src/main.ts#L9) | Unresolved argument of vue#createApp |
| 34 | `VUE-007` | [apps/helloworld/src/main.js:26](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/helloworld/src/main.js#L26) | Unresolved argument of vue#createApp |
| 35 | `VUE-007` | [apps/molgenis-viz/src/main.js:6](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/molgenis-viz/src/main.js#L6) | Unresolved argument of vue#createApp |
| 36 | `VUE-007` | [apps/nestor-public/src/main.ts:10](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/nestor-public/src/main.ts#L10) | Unresolved argument of vue#createApp |
| 37 | `VUE-007` | [apps/pages/src/main.js:32](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/pages/src/main.js#L32) | Unresolved argument of vue#createApp |
| 38 | `VUE-007` | [apps/projectmanager/src/main.js:31](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/projectmanager/src/main.js#L31) | Unresolved argument of vue#createApp |
| 39 | `VUE-007` | [apps/schema/src/main.js:23](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/schema/src/main.js#L23) | Unresolved argument of vue#createApp |
| 40 | `VUE-007` | [apps/schema/src/main.js:24](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/schema/src/main.js#L24) | Unresolved argument of vue#createApp |
| 41 | `VUE-007` | [apps/settings/src/main.js:54](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/settings/src/main.js#L54) | Unresolved argument of vue#createApp |
| 42 | `VUE-008` | [apps/catalogue/app/stores/useCartStore.ts:66](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/catalogue/app/stores/useCartStore.ts#L66) | A condition decides whether vue#watch runs |
| 43 | `VUE-008` | [apps/directory/src/stores/filtersStore.ts:91](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/directory/src/stores/filtersStore.ts#L91) | Unresolved argument of vue#watch |
| 44 | `VUE-008` | [apps/tailwind-components/app/composables/useForm.ts:36](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L36) | A condition decides whether vue#watch runs |
| 45 | `VUE-008` | [apps/tailwind-components/app/composables/useForm.ts:57](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L57) | A condition decides whether vue#watch runs |
| 46 | `VUE-009` | [apps/tailwind-components/app/composables/useFilters.ts:405](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useFilters.ts#L405) | A condition decides whether vue#computed runs |
| 47 | `VUE-009` | [apps/tailwind-components/app/composables/useFilters.ts:419](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useFilters.ts#L419) | A condition decides whether vue#computed runs |
| 48 | `VUE-009` | [apps/tailwind-components/app/composables/useFilters.ts:428](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useFilters.ts#L428) | A condition decides whether vue#computed runs |
| 49 | `VUE-009` | [apps/tailwind-components/app/composables/useFilters.ts:437](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useFilters.ts#L437) | A condition decides whether vue#computed runs |
| 50 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:166](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L166) | A condition decides whether vue#computed runs |
| 51 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:172](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L172) | A condition decides whether vue#computed runs |
| 52 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:185](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L185) | A condition decides whether vue#computed runs |
| 53 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:238](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L238) | A condition decides whether vue#computed runs |
| 54 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:247](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L247) | A condition decides whether vue#computed runs |
| 55 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:252](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L252) | A condition decides whether vue#computed runs |
| 56 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:284](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L284) | A condition decides whether vue#computed runs |
| 57 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:292](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L292) | A condition decides whether vue#computed runs |
| 58 | `VUE-009` | [apps/tailwind-components/app/composables/useForm.ts:295](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useForm.ts#L295) | A condition decides whether vue#computed runs |
| 59 | `VUE-010` | [apps/catalogue/app/stores/useCartStore.ts:14](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/catalogue/app/stores/useCartStore.ts#L14) | Unresolved argument of vue#reactive |
| 60 | `VUE-010` | [apps/tailwind-components/app/composables/useFilters.ts:815](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/app/composables/useFilters.ts#L815) | Unresolved argument of vue#readonly |
| 61 | `VUE-010` | [apps/tailwind-components/tests/vitest/composables/useFiltersBoolTree.test.ts:25](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/tests/vitest/composables/useFiltersBoolTree.test.ts#L25) | Unresolved argument of vue#reactive |
| 62 | `VUE-010` | [apps/tailwind-components/tests/vitest/composables/useFiltersToggleCounts.test.ts:22](https://github.com/molgenis/molgenis-emx2/blob/791bb20637955662494c8bef45ee3dba2c65c2a2/apps/tailwind-components/tests/vitest/composables/useFiltersToggleCounts.test.ts#L22) | Unresolved argument of vue#reactive |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.22 | 0 | 155 | 57 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 118 |
| `axios` | 1.20.0 | 0 | 16 | 0 | 16 |
| `nuxt` | 4.7.1 | 0 | 12 | 5 | 2 |
| `@vitejs/plugin-react` | 5.1.4 | 0 | 0 | 0 | 6 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `graphql` | 16.12.0 | 0 | 0 | 0 | 0 |
| `react` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **184** | **62** | **142** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 8 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 8 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 8 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 8 |
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 2 | 1 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 2 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 5 | 1 | 0 |
| [`NUXT-006`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70) | 0 | 1 | 3 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 2 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 8 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 44 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 4 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 49 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 13 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 18 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 18 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 18 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 18 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 20 | 4 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 93 | 13 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 6 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.4 (rules cover 6.x), `graphql` 16.12.0 (rules cover 17.x), `tailwindcss` 3.4.17 (rules cover 4.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `react`, `vite` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 88 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fortawesome/fontawesome-free`, `@golar/vue`, `@graphiql/toolkit`, `@heroicons/vue`, `@nuxt/test-utils`, `@nuxtjs/tailwindcss`, `@parcel/watcher`, `@pinia/nuxt`, `@playwright/test`, `@popperjs/core`, `@tailwindcss/container-queries`, `@types/d3`, `@types/lodash`, `@types/markdown-it`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@vitejs/plugin-vue`, `@vue/server-renderer`, `@vue/test-utils`, `@vue/vue3-jest`, `@vuepic/vue-datepicker`, `@vueuse/components`, `@vueuse/core`, `@vueuse/integrations`, `autoprefixer`, `bootstrap-icons`, `click-outside-vue3`, `consola`, `core-js`, `cross-env`, `d3`, `d3-scale-chromatic`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `flatpickr`, `floating-vue`, `focus-trap`, `globals`, `golar`, `graphiql`, `graphql-request`, `graphql-tag`, `happy-dom`, `heroicons`, `http-server`, `if-env`, `install`, `jsdom`, `lodash`, `markdown-it`, `mermaid`, `monaco-editor`, `nomnoml`, `nuxt-gtag`, `nuxt-monaco-editor`, `ofetch`, `pinia`, `playwright-core`, `postcss`, `postcss-custom-properties`, `prettier`, `sanitize-html`, `sass`, `shelljs`, `std-env`, `svgo`, `turbo`, `typescript`, `ufo`, `universal-cookie`, `v-scroll-lock`, `vite-plugin-html`, `vite-plugin-monaco-editor`, `vue-draggable-next`, `vue-flatpickr-component`, `vue-gtag`, `vue-router`, `vue-scrollto`, `vue-tsc`, `vue3-colorpicker`, `vue3-cookies`, `vuedraggable`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/molgenis/molgenis-emx2.git
cd molgenis-emx2
git checkout 791bb20637955662494c8bef45ee3dba2c65c2a2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
