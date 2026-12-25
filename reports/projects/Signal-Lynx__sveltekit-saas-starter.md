# Signal-Lynx/sveltekit-saas-starter

The scan reported 14 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Signal-Lynx/sveltekit-saas-starter](https://github.com/Signal-Lynx/sveltekit-saas-starter) |
| Commit | [`7bdf36c`](https://github.com/Signal-Lynx/sveltekit-saas-starter/tree/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 148 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 184 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 14 | Code Assist found that the code breaks the rule |
| Passed | 130 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **184** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Signal-Lynx__sveltekit-saas-starter.csv](Signal-Lynx__sveltekit-saas-starter.csv).

## Findings

### 1. Warning: `SVELTEKIT-010`, 14 places

| | |
|---|---|
| Rule | `SVELTEKIT-010` ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186)) |
| Severity | Warning |
| Library | `@sveltejs/kit` 3.5.2 |
| Review | Confirmed by reading the code: 7, Confirmed by a script: 7 |

**Problem.** json() and text() are deprecated in SvelteKit 3.

**Fix.** Return Response.json(data, init) or new Response(text, init) from endpoints.

<details>
<summary>All 14 places</summary>

- [src/routes/(admin)/account/subscription/portal/+server.ts:73](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscription/portal/%2Bserver.ts#L73)
- [src/routes/(admin)/account/subscription/portal/+server.ts:83](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscription/portal/%2Bserver.ts#L83)
- [src/routes/(admin)/account/subscription/portal/+server.ts:124](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscription/portal/%2Bserver.ts#L124)
- [src/routes/(admin)/account/subscription/portal/+server.ts:134](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscription/portal/%2Bserver.ts#L134)
- [src/routes/(marketing)/search/api.json/+server.ts:77](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28marketing%29/search/api.json/%2Bserver.ts#L77)
- [src/routes/(marketing)/search/api.json/+server.ts:81](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28marketing%29/search/api.json/%2Bserver.ts#L81)
- [src/routes/api/admin/stripe-pulse/+server.ts:10](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/api/admin/stripe-pulse/%2Bserver.ts#L10)
- [src/routes/api/report-error/+server.ts:19](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/api/report-error/%2Bserver.ts#L19)
- [src/routes/api/report-error/+server.ts:23](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/api/report-error/%2Bserver.ts#L23)
- [src/routes/api/report-error/+server.ts:25](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/api/report-error/%2Bserver.ts#L25)
- [src/routes/test-email/+server.ts:79](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/test-email/%2Bserver.ts#L79)
- [src/routes/test-email/+server.ts:98](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/test-email/%2Bserver.ts#L98)
- [src/routes/test-email/+server.ts:145](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/test-email/%2Bserver.ts#L145)
- [src/routes/test-email/+server.ts:159](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/test-email/%2Bserver.ts#L159)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/lib/server/r2.ts:43](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/r2.ts#L43) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 2 | `AWS-S3-004` | [src/routes/api/\[...filepath\]/+server.ts:84](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/api/%5B...filepath%5D/%2Bserver.ts#L84) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-005` | [src/routes/api/\[...filepath\]/+server.ts:84](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/api/%5B...filepath%5D/%2Bserver.ts#L84) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 4 | `STRIPE-002` | [src/lib/server/admin/customers.ts:54](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/admin/customers.ts#L54) | Unresolved argument of stripe#default |
| 5 | `STRIPE-002` | [src/lib/server/admin/metrics.ts:20](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/admin/metrics.ts#L20) | Unresolved argument of stripe#default |
| 6 | `STRIPE-002` | [src/lib/server/admin/stripe\_pulse.ts:18](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/admin/stripe_pulse.ts#L18) | Unresolved argument of stripe#default |
| 7 | `STRIPE-002` | [src/lib/server/subscription\_helpers.ts:15](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/subscription_helpers.ts#L15) | Unresolved argument of stripe#default |
| 8 | `STRIPE-002` | [src/routes/(admin)/account/(menu)/billing/manage/+page.server.ts:24](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/%28menu%29/billing/manage/%2Bpage.server.ts#L24) | Unresolved argument of stripe#default |
| 9 | `STRIPE-002` | [src/routes/(admin)/account/purchase-success/+page.server.ts:44](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/purchase-success/%2Bpage.server.ts#L44) | Unresolved argument of stripe#default |
| 10 | `STRIPE-002` | [src/routes/(admin)/account/subscribe/\[slug\]/+page.server.ts:169](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscribe/%5Bslug%5D/%2Bpage.server.ts#L169) | Unresolved argument of stripe#default |
| 11 | `STRIPE-002` | [src/routes/(admin)/account/subscription/portal/+server.ts:16](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscription/portal/%2Bserver.ts#L16) | Unresolved argument of stripe#default |
| 12 | `STRIPE-002` | [src/routes/api/admin/stripe-timeseries/+server.ts:305](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/api/admin/stripe-timeseries/%2Bserver.ts#L305) | Unresolved argument of stripe#default |
| 13 | `STRIPE-015` | [src/routes/(admin)/account/subscription/portal/+server.ts:111](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscription/portal/%2Bserver.ts#L111) | Unresolved argument of stripe#default |
| 14 | `STRIPE-018` | [src/routes/(admin)/account/subscribe/\[slug\]/+page.server.ts:228](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscribe/%5Bslug%5D/%2Bpage.server.ts#L228) | Cannot verify stripe#default payment_method_types |
| 15 | `SUPABASE-002` | [src/lib/server/password-proof.ts:18](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/password-proof.ts#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-002` | [src/lib/server/supabaseAdmin.ts:41](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/supabaseAdmin.ts#L41) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-003` | [src/lib/server/password-proof.ts:18](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/password-proof.ts#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-003` | [src/lib/server/supabaseAdmin.ts:41](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/lib/server/supabaseAdmin.ts#L41) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SVELTEKIT-003` | [src/hooks.server.ts:189](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/hooks.server.ts#L189) | A condition decides whether @sveltejs/kit#redirect runs |
| 20 | `SVELTEKIT-003` | [src/hooks.server.ts:201](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/hooks.server.ts#L201) | A condition decides whether @sveltejs/kit#redirect runs |
| 21 | `SVELTEKIT-003` | [src/hooks.server.ts:218](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/hooks.server.ts#L218) | A condition decides whether @sveltejs/kit#redirect runs |
| 22 | `SVELTEKIT-003` | [src/hooks.server.ts:746](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/hooks.server.ts#L746) | A condition decides whether @sveltejs/kit#redirect runs |
| 23 | `SVELTEKIT-003` | [src/routes/(admin)/account/+layout.server.ts:20](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/%2Blayout.server.ts#L20) | A condition decides whether @sveltejs/kit#redirect runs |
| 24 | `SVELTEKIT-003` | [src/routes/(admin)/account/purchase-success/+page.server.ts:22](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/purchase-success/%2Bpage.server.ts#L22) | A condition decides whether @sveltejs/kit#redirect runs |
| 25 | `SVELTEKIT-003` | [src/routes/(admin)/account/subscribe/\[slug\]/+page.server.ts:45](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscribe/%5Bslug%5D/%2Bpage.server.ts#L45) | A condition decides whether @sveltejs/kit#redirect runs |
| 26 | `SVELTEKIT-003` | [src/routes/(admin)/account/subscribe/\[slug\]/+page.server.ts:66](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/%28admin%29/account/subscribe/%5Bslug%5D/%2Bpage.server.ts#L66) | A condition decides whether @sveltejs/kit#redirect runs |
| 27 | `SVELTEKIT-003` | [src/routes/access/+page.server.ts:61](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/access/%2Bpage.server.ts#L61) | A condition decides whether @sveltejs/kit#redirect runs |
| 28 | `SVELTEKIT-003` | [src/routes/access/+page.server.ts:92](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/access/%2Bpage.server.ts#L92) | A condition decides whether @sveltejs/kit#redirect runs |
| 29 | `SVELTEKIT-003` | [src/routes/test/purchase-success/+server.ts:20](https://github.com/Signal-Lynx/sveltekit-saas-starter/blob/7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2/src/routes/test/purchase-success/%2Bserver.ts#L20) | A condition decides whether @sveltejs/kit#redirect runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 3.5.2 | 14 | 59 | 11 | 0 |
| `stripe` | 23.1.0 | 0 | 29 | 11 | 9 |
| `vitest` | 5.1.2 | 0 | 18 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 15 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1187.0 | 0 | 4 | 3 | 2 |
| `@supabase/supabase-js` | 2.120.0 | 0 | 3 | 4 | 0 |
| `svelte` | 5.60.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **14** | **130** | **29** | **11** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 9 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 9 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 9 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 9 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 9 | 0 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 1 | 1 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 1 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 22 | 0 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 36 | 11 | 0 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 14 | 0 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 5 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 10 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sesv2`, `@aws-sdk/s3-request-presigner`, `@eslint/js`, `@opentelemetry/api`, `@playwright/test`, `@supabase/ssr`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-vercel`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/node`, `cookie`, `daisyui`, `devalue`, `esbuild`, `eslint`, `eslint-plugin-svelte`, `fuse.js`, `globals`, `handlebars`, `postcss`, `prettier`, `prettier-plugin-svelte`, `svelte-check`, `svelte-eslint-parser`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Signal-Lynx/sveltekit-saas-starter.git
cd sveltekit-saas-starter
git checkout 7bdf36c4cb3f948d9ce5163ee3acf2f39e6c82c2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
