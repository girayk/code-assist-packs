# StirStudios/nuxtjs-drupal-stir

The scan reported no problems. 157 of the 550 checks stayed open.

| | |
|---|---|
| Project | [StirStudios/nuxtjs-drupal-stir](https://github.com/StirStudios/nuxtjs-drupal-stir), "Production-ready Nuxt 4 layer for decoupled Drupal 11 sites with Nuxt UI, Tailwind CSS, SSR, inline editing, accessibility, SEO, and Webforms." |
| Commit | [`9d3b2ac`](https://github.com/StirStudios/nuxtjs-drupal-stir/tree/9d3b2acdbb0caab4015ff4a83e3924b860967b3f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 693 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 550 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 393 | The code follows the rule |
| Open | 157 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **550** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [StirStudios__nuxtjs-drupal-stir.csv](StirStudios__nuxtjs-drupal-stir.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 157 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **157** | |

<details>
<summary>All 157 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-004` | [tests/nuxt/runtime/DrupalTabsAccountMenu.nuxt.spec.ts:22](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/DrupalTabsAccountMenu.nuxt.spec.ts#L22) | Unresolved argument of #imports#useState |
| 2 | `NUXT-004` | [tests/nuxt/runtime/DrupalTabsAccountMenu.nuxt.spec.ts:57](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/DrupalTabsAccountMenu.nuxt.spec.ts#L57) | Unresolved argument of #imports#useState |
| 3 | `NUXT-004` | [tests/nuxt/runtime/DrupalTabsAccountMenu.nuxt.spec.ts:84](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/DrupalTabsAccountMenu.nuxt.spec.ts#L84) | Unresolved argument of #imports#useState |
| 4 | `NUXT-004` | [tests/nuxt/runtime/DrupalTabsAdminMenu.nuxt.spec.ts:33](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/DrupalTabsAdminMenu.nuxt.spec.ts#L33) | Unresolved argument of #imports#useState |
| 5 | `NUXT-004` | [tests/nuxt/runtime/DrupalTabsEnvironment.nuxt.spec.ts:19](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/DrupalTabsEnvironment.nuxt.spec.ts#L19) | Unresolved argument of #imports#useState |
| 6 | `NUXT-004` | [tests/nuxt/runtime/DrupalTabsStalePage.nuxt.spec.ts:31](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/DrupalTabsStalePage.nuxt.spec.ts#L31) | Unresolved argument of #imports#useState |
| 7 | `NUXT-004` | [tests/nuxt/runtime/DrupalTabsStalePage.nuxt.spec.ts:63](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/DrupalTabsStalePage.nuxt.spec.ts#L63) | Unresolved argument of #imports#useState |
| 8 | `NUXT-004` | [tests/nuxt/runtime/Popup.nuxt.spec.ts:23](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/Popup.nuxt.spec.ts#L23) | Unresolved argument of #imports#useState |
| 9 | `NUXT-004` | [tests/nuxt/runtime/Popup.nuxt.spec.ts:24](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/Popup.nuxt.spec.ts#L24) | Unresolved argument of #imports#useState |
| 10 | `NUXT-004` | [tests/nuxt/runtime/drupalPageCommit.nuxt.spec.ts:34](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/drupalPageCommit.nuxt.spec.ts#L34) | Unresolved argument of #imports#useState |
| 11 | `NUXT-004` | [tests/nuxt/runtime/useLeadMedia.nuxt.spec.ts:73](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/useLeadMedia.nuxt.spec.ts#L73) | Unresolved argument of #imports#useState |
| 12 | `NUXT-004` | [tests/nuxt/runtime/useLeadMedia.nuxt.spec.ts:83](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/useLeadMedia.nuxt.spec.ts#L83) | Unresolved argument of #imports#useState |
| 13 | `VALIBOT-006` | [layers/auth/app/utils/validationErrors.ts:17](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/app/utils/validationErrors.ts#L17) | Cannot verify valibot#safeParse ~run |
| 14 | `VALIBOT-006` | [layers/auth/server/utils/authUiConfigApi.ts:159](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L159) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [layers/core/server/utils/componentTree.ts:64](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L64) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [layers/core/server/utils/componentTree.ts:73](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L73) | Cannot verify valibot#parse ~run |
| 17 | `VALIBOT-006` | [layers/listing/server/utils/listingApi.ts:51](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L51) | Cannot verify valibot#safeParse ~run |
| 18 | `VALIBOT-006` | [layers/seo/server/utils/pageSummaryApi.ts:14](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/pageSummaryApi.ts#L14) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-006` | [layers/seo/server/utils/sitemapApi.ts:39](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapApi.ts#L39) | Cannot verify valibot#parse ~run |
| 20 | `VALIBOT-006` | [layers/seo/server/utils/sitemapExtensions.ts:105](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L105) | Cannot verify valibot#safeParse ~run |
| 21 | `VALIBOT-006` | [tests/contracts/webformKitchenSink.spec.ts:98](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/contracts/webformKitchenSink.spec.ts#L98) | Cannot verify valibot#safeParse ~run |
| 22 | `VALIBOT-006` | [tests/utils/authValidation.spec.ts:12](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/authValidation.spec.ts#L12) | Cannot verify valibot#safeParse ~run |
| 23 | `VALIBOT-006` | [tests/utils/authValidation.spec.ts:16](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/authValidation.spec.ts#L16) | Cannot verify valibot#safeParse ~run |
| 24 | `VALIBOT-006` | [tests/utils/authValidation.spec.ts:30](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/authValidation.spec.ts#L30) | Cannot verify valibot#parse ~run |
| 25 | `VALIBOT-006` | [tests/utils/authValidation.spec.ts:39](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/authValidation.spec.ts#L39) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [tests/utils/authValidation.spec.ts:64](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/authValidation.spec.ts#L64) | Cannot verify valibot#parse ~run |
| 27 | `VALIBOT-006` | [tests/utils/authValidation.spec.ts:70](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/authValidation.spec.ts#L70) | Cannot verify valibot#parse ~run |
| 28 | `VALIBOT-006` | [tests/utils/authValidation.spec.ts:82](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/authValidation.spec.ts#L82) | Cannot verify valibot#parse ~run |
| 29 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:40](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L40) | Cannot verify valibot#parse ~run |
| 30 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:59](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L59) | Cannot verify valibot#parseAsync ~run |
| 31 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:61](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L61) | Cannot verify valibot#parseAsync ~run |
| 32 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:65](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L65) | Cannot verify valibot#parseAsync ~run |
| 33 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:98](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L98) | Cannot verify valibot#parseAsync ~run |
| 34 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:105](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L105) | Cannot verify valibot#parseAsync ~run |
| 35 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:107](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L107) | Cannot verify valibot#parseAsync ~run |
| 36 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:136](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L136) | Cannot verify valibot#parseAsync ~run |
| 37 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:141](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L141) | Cannot verify valibot#parseAsync ~run |
| 38 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:144](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L144) | Cannot verify valibot#parseAsync ~run |
| 39 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:167](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L167) | Cannot verify valibot#parseAsync ~run |
| 40 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:173](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L173) | Cannot verify valibot#parseAsync ~run |
| 41 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:191](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L191) | Cannot verify valibot#parseAsync ~run |
| 42 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:210](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L210) | Cannot verify valibot#parse ~run |
| 43 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:211](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L211) | Cannot verify valibot#parse ~run |
| 44 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:212](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L212) | Cannot verify valibot#parse ~run |
| 45 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:228](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L228) | Cannot verify valibot#parse ~run |
| 46 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:242](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L242) | Cannot verify valibot#parse ~run |
| 47 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:243](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L243) | Cannot verify valibot#parse ~run |
| 48 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:259](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L259) | Cannot verify valibot#parse ~run |
| 49 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:260](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L260) | Cannot verify valibot#parse ~run |
| 50 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:261](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L261) | Cannot verify valibot#parse ~run |
| 51 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:271](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L271) | Cannot verify valibot#parse ~run |
| 52 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:272](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L272) | Cannot verify valibot#parse ~run |
| 53 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:273](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L273) | Cannot verify valibot#parse ~run |
| 54 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:291](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L291) | Cannot verify valibot#parse ~run |
| 55 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:292](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L292) | Cannot verify valibot#parse ~run |
| 56 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:308](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L308) | Cannot verify valibot#parse ~run |
| 57 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:309](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L309) | Cannot verify valibot#parse ~run |
| 58 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:324](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L324) | Cannot verify valibot#parse ~run |
| 59 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:325](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L325) | Cannot verify valibot#parse ~run |
| 60 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:334](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L334) | Cannot verify valibot#parse ~run |
| 61 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:335](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L335) | Cannot verify valibot#parse ~run |
| 62 | `VALIBOT-006` | [tests/utils/buildValidationSchema.spec.ts:343](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/utils/buildValidationSchema.spec.ts#L343) | Cannot verify valibot#parse ~run |
| 63 | `VALIBOT-007` | [layers/auth/app/utils/authValidation.ts:96](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/app/utils/authValidation.ts#L96) | Cannot verify valibot#pipe ~run |
| 64 | `VALIBOT-007` | [layers/auth/app/utils/authValidation.ts:114](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/app/utils/authValidation.ts#L114) | Cannot verify valibot#pipe ~run |
| 65 | `VALIBOT-007` | [layers/auth/server/utils/authUiConfigApi.ts:23](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L23) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [layers/auth/server/utils/authUiConfigApi.ts:127](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L127) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [layers/auth/server/utils/authUiConfigApi.ts:128](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L128) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [layers/auth/server/utils/authUiConfigApi.ts:136](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L136) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [layers/core/server/utils/componentTree.ts:24](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L24) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [layers/core/server/utils/componentTree.ts:47](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L47) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [layers/listing/server/utils/listingApi.ts:6](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L6) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [layers/listing/server/utils/listingApi.ts:7](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L7) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [layers/listing/server/utils/listingApi.ts:16](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L16) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [layers/listing/server/utils/listingApi.ts:20](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L20) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [layers/listing/server/utils/listingApi.ts:31](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L31) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [layers/listing/server/utils/listingApi.ts:35](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L35) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [layers/listing/server/utils/listingApi.ts:36](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L36) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [layers/listing/server/utils/listingApi.ts:37](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L37) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [layers/seo/server/utils/pageSummaryApi.ts:8](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/pageSummaryApi.ts#L8) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [layers/seo/server/utils/pageSummaryApi.ts:9](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/pageSummaryApi.ts#L9) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-007` | [layers/seo/server/utils/sitemapApi.ts:27](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapApi.ts#L27) | Cannot verify valibot#pipe ~run |
| 82 | `VALIBOT-007` | [layers/seo/server/utils/sitemapExtensions.ts:43](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L43) | Cannot verify valibot#pipe ~run |
| 83 | `VALIBOT-007` | [layers/seo/server/utils/sitemapExtensions.ts:63](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L63) | Cannot verify valibot#pipe ~run |
| 84 | `VALIBOT-007` | [layers/seo/server/utils/sitemapExtensions.ts:65](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L65) | Cannot verify valibot#pipe ~run |
| 85 | `VALIBOT-007` | [layers/seo/server/utils/sitemapExtensions.ts:66](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L66) | Cannot verify valibot#pipe ~run |
| 86 | `VALIBOT-007` | [layers/seo/server/utils/sitemapExtensions.ts:70](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L70) | Cannot verify valibot#pipe ~run |
| 87 | `VALIBOT-008` | [layers/auth/app/utils/authValidation.ts:96](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/app/utils/authValidation.ts#L96) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [layers/auth/app/utils/authValidation.ts:114](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/app/utils/authValidation.ts#L114) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-008` | [layers/auth/server/utils/authUiConfigApi.ts:23](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L23) | Unresolved argument of valibot#pipe |
| 90 | `VALIBOT-008` | [layers/auth/server/utils/authUiConfigApi.ts:127](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L127) | Unresolved argument of valibot#pipe |
| 91 | `VALIBOT-008` | [layers/auth/server/utils/authUiConfigApi.ts:128](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L128) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [layers/auth/server/utils/authUiConfigApi.ts:136](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L136) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [layers/core/server/utils/componentTree.ts:24](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L24) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-008` | [layers/core/server/utils/componentTree.ts:47](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L47) | Unresolved argument of valibot#pipe |
| 95 | `VALIBOT-008` | [layers/listing/server/utils/listingApi.ts:6](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L6) | Unresolved argument of valibot#pipe |
| 96 | `VALIBOT-008` | [layers/listing/server/utils/listingApi.ts:7](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L7) | Unresolved argument of valibot#pipe |
| 97 | `VALIBOT-008` | [layers/listing/server/utils/listingApi.ts:16](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L16) | Unresolved argument of valibot#pipe |
| 98 | `VALIBOT-008` | [layers/listing/server/utils/listingApi.ts:20](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L20) | Unresolved argument of valibot#pipe |
| 99 | `VALIBOT-008` | [layers/listing/server/utils/listingApi.ts:31](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L31) | Unresolved argument of valibot#pipe |
| 100 | `VALIBOT-008` | [layers/listing/server/utils/listingApi.ts:35](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L35) | Unresolved argument of valibot#pipe |
| 101 | `VALIBOT-008` | [layers/listing/server/utils/listingApi.ts:36](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L36) | Unresolved argument of valibot#pipe |
| 102 | `VALIBOT-008` | [layers/listing/server/utils/listingApi.ts:37](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L37) | Unresolved argument of valibot#pipe |
| 103 | `VALIBOT-008` | [layers/seo/server/utils/pageSummaryApi.ts:8](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/pageSummaryApi.ts#L8) | Unresolved argument of valibot#pipe |
| 104 | `VALIBOT-008` | [layers/seo/server/utils/pageSummaryApi.ts:9](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/pageSummaryApi.ts#L9) | Unresolved argument of valibot#pipe |
| 105 | `VALIBOT-008` | [layers/seo/server/utils/sitemapApi.ts:27](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapApi.ts#L27) | Unresolved argument of valibot#pipe |
| 106 | `VALIBOT-008` | [layers/seo/server/utils/sitemapExtensions.ts:43](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L43) | Unresolved argument of valibot#pipe |
| 107 | `VALIBOT-008` | [layers/seo/server/utils/sitemapExtensions.ts:63](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L63) | Unresolved argument of valibot#pipe |
| 108 | `VALIBOT-008` | [layers/seo/server/utils/sitemapExtensions.ts:65](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L65) | Unresolved argument of valibot#pipe |
| 109 | `VALIBOT-008` | [layers/seo/server/utils/sitemapExtensions.ts:66](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L66) | Unresolved argument of valibot#pipe |
| 110 | `VALIBOT-008` | [layers/seo/server/utils/sitemapExtensions.ts:70](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L70) | Unresolved argument of valibot#pipe |
| 111 | `VALIBOT-009` | [layers/listing/server/utils/listingApi.ts:16](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L16) | Unresolved argument of valibot#regex |
| 112 | `VALIBOT-015` | [layers/auth/app/utils/authValidation.ts:79](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/app/utils/authValidation.ts#L79) | Cannot verify valibot#optional ~run |
| 113 | `VALIBOT-015` | [layers/auth/server/utils/authUiConfigApi.ts:57](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L57) | Cannot verify valibot#optional ~run |
| 114 | `VALIBOT-015` | [layers/auth/server/utils/authUiConfigApi.ts:124](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L124) | Cannot verify valibot#optional ~run |
| 115 | `VALIBOT-015` | [layers/auth/server/utils/authUiConfigApi.ts:136](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/auth/server/utils/authUiConfigApi.ts#L136) | Cannot verify valibot#array ~run |
| 116 | `VALIBOT-015` | [layers/core/server/utils/componentTree.ts:25](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L25) | Cannot verify valibot#array ~run |
| 117 | `VALIBOT-015` | [layers/core/server/utils/componentTree.ts:31](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L31) | Cannot verify valibot#record ~run |
| 118 | `VALIBOT-015` | [layers/core/server/utils/componentTree.ts:37](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L37) | Cannot verify valibot#array ~run |
| 119 | `VALIBOT-015` | [layers/core/server/utils/componentTree.ts:42](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L42) | Cannot verify valibot#record ~run |
| 120 | `VALIBOT-015` | [layers/core/server/utils/componentTree.ts:48](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L48) | Cannot verify valibot#optional ~run |
| 121 | `VALIBOT-015` | [layers/core/server/utils/componentTree.ts:49](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/core/server/utils/componentTree.ts#L49) | Cannot verify valibot#optional ~run |
| 122 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:17](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L17) | Cannot verify valibot#array ~run |
| 123 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:17](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L17) | Cannot verify valibot#record ~run |
| 124 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:21](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L21) | Cannot verify valibot#nullable ~run |
| 125 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:22](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L22) | Cannot verify valibot#nullable ~run |
| 126 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:23](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L23) | Cannot verify valibot#nullable ~run |
| 127 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:27](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L27) | Cannot verify valibot#array ~run |
| 128 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:27](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L27) | Cannot verify valibot#record ~run |
| 129 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:28](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L28) | Cannot verify valibot#array ~run |
| 130 | `VALIBOT-015` | [layers/listing/server/utils/listingApi.ts:28](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/listing/server/utils/listingApi.ts#L28) | Cannot verify valibot#record ~run |
| 131 | `VALIBOT-015` | [layers/seo/server/utils/pageSummaryApi.ts:8](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/pageSummaryApi.ts#L8) | Cannot verify valibot#array ~run |
| 132 | `VALIBOT-015` | [layers/seo/server/utils/pageSummaryApi.ts:11](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/pageSummaryApi.ts#L11) | Cannot verify valibot#nullable ~run |
| 133 | `VALIBOT-015` | [layers/seo/server/utils/sitemapApi.ts:26](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapApi.ts#L26) | Cannot verify valibot#array ~run |
| 134 | `VALIBOT-015` | [layers/seo/server/utils/sitemapApi.ts:28](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapApi.ts#L28) | Cannot verify valibot#nullable ~run |
| 135 | `VALIBOT-015` | [layers/seo/server/utils/sitemapApi.ts:29](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapApi.ts#L29) | Cannot verify valibot#nullable ~run |
| 136 | `VALIBOT-015` | [layers/seo/server/utils/sitemapApi.ts:30](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapApi.ts#L30) | Cannot verify valibot#nullable ~run |
| 137 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:53](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L53) | Cannot verify valibot#optional ~run |
| 138 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:57](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L57) | Cannot verify valibot#optional ~run |
| 139 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:58](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L58) | Cannot verify valibot#optional ~run |
| 140 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:59](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L59) | Cannot verify valibot#optional ~run |
| 141 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:60](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L60) | Cannot verify valibot#optional ~run |
| 142 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:68](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L68) | Cannot verify valibot#optional ~run |
| 143 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:69](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L69) | Cannot verify valibot#optional ~run |
| 144 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:70](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L70) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:71](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L71) | Cannot verify valibot#optional ~run |
| 146 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:72](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L72) | Cannot verify valibot#optional ~run |
| 147 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:85](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L85) | Cannot verify valibot#array ~run |
| 148 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:85](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L85) | Cannot verify valibot#optional ~run |
| 149 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:86](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L86) | Cannot verify valibot#array ~run |
| 150 | `VALIBOT-015` | [layers/seo/server/utils/sitemapExtensions.ts:86](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/seo/server/utils/sitemapExtensions.ts#L86) | Cannot verify valibot#optional ~run |
| 151 | `VALIBOT-015` | [layers/webform/app/utils/buildValidationSchema.ts:69](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/webform/app/utils/buildValidationSchema.ts#L69) | Cannot verify valibot#array ~run |
| 152 | `VALIBOT-016` | [layers/webform/app/utils/buildValidationSchema.ts:51](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/webform/app/utils/buildValidationSchema.ts#L51) | Unresolved argument of valibot#object |
| 153 | `VALIBOT-016` | [layers/webform/app/utils/buildValidationSchema.ts:67](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/layers/webform/app/utils/buildValidationSchema.ts#L67) | Unresolved argument of valibot#object |
| 154 | `VUE-010` | [tests/nuxt/runtime/FieldRenderer.nuxt.spec.ts:593](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/FieldRenderer.nuxt.spec.ts#L593) | Unresolved argument of vue#reactive |
| 155 | `VUE-010` | [tests/nuxt/runtime/FieldRenderer.nuxt.spec.ts:618](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/FieldRenderer.nuxt.spec.ts#L618) | Unresolved argument of vue#reactive |
| 156 | `VUE-010` | [tests/nuxt/runtime/FieldRenderer.nuxt.spec.ts:637](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/FieldRenderer.nuxt.spec.ts#L637) | Unresolved argument of vue#reactive |
| 157 | `VUE-010` | [tests/nuxt/runtime/FieldRenderer.nuxt.spec.ts:653](https://github.com/StirStudios/nuxtjs-drupal-stir/blob/9d3b2acdbb0caab4015ff4a83e3924b860967b3f/tests/nuxt/runtime/FieldRenderer.nuxt.spec.ts#L653) | Unresolved argument of vue#reactive |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 235 | 0 | 0 |
| `valibot` | 1.6.0 | 0 | 72 | 141 | 0 |
| `vue` | 3.5.48 | 0 | 66 | 4 | 0 |
| `nuxt` | 4.7.1 | 0 | 16 | 12 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 4 | 0 | 0 |
| **Total** | | **0** | **393** | **157** | **0** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 2 | 12 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 13 | 0 | 0 |
| [`TAILWIND-001`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838) | 0 | 1 | 0 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 1 | 0 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 50 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 24 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 24 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 12 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 8 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 5 | 0 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 12 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 40 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 35 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 54 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 127 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 25 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 17 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 11 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 5 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 52 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 8 | 4 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 56 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@iconify-json/lucide`, `@internationalized/date`, `@nuxt/eslint`, `@nuxt/image`, `@nuxt/kit`, `@nuxt/schema`, `@nuxt/scripts`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxtjs/plausible`, `@nuxtjs/robots`, `@nuxtjs/sitemap`, `@nuxtjs/turnstile`, `@plausible-analytics/tracker`, `@playwright/test`, `@tiptap/core`, `@tiptap/extension-bullet-list`, `@tiptap/extension-document`, `@tiptap/extension-drag-handle`, `@tiptap/extension-heading`, `@tiptap/extension-link`, `@tiptap/extension-list-item`, `@tiptap/extension-ordered-list`, `@tiptap/extension-paragraph`, `@tiptap/extension-text`, `@tiptap/vue-3`, `@types/node`, `@unhead/vue`, `@vitest/coverage-v8`, `@vue/shared`, `@vue/test-utils`, `@vueuse/core`, `ajv`, `chrome-launcher`, `eslint`, `globals`, `h3`, `happy-dom`, `jiti`, `jscpd`, `lighthouse`, `motion-v`, `nostics`, `nuxt-vitalizer`, `prettier`, `prettier-plugin-tailwindcss`, `rate-limiter-flexible`, `release-it`, `sharp`, `typescript`, `ultrahtml`, `undici`, `unhead`, `vue-draggable-plus`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/StirStudios/nuxtjs-drupal-stir.git
cd nuxtjs-drupal-stir
git checkout 9d3b2acdbb0caab4015ff4a83e3924b860967b3f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
