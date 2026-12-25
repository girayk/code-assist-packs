# ciscoheat/sveltekit-superforms

The scan reported 3 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [ciscoheat/sveltekit-superforms](https://github.com/ciscoheat/sveltekit-superforms), "Making SvelteKit forms a pleasure to use!" |
| Commit | [`8b26bb2`](https://github.com/ciscoheat/sveltekit-superforms/tree/8b26bb2c561fce492d41b528d2519bbcee1770ad) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 484 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 494 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 375 | The code follows the rule |
| Open | 101 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **494** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ciscoheat__sveltekit-superforms.csv](ciscoheat__sveltekit-superforms.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `SVELTEKIT-010`, 2 places

| | |
|---|---|
| Rule | `SVELTEKIT-010` ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186)) |
| Severity | Warning |
| Library | `@sveltejs/kit` 3.0.0 |
| Review | Confirmed by reading the code |

**Problem.** json() and text() are deprecated in SvelteKit 3.

**Fix.** Return Response.json(data, init) or new Response(text, init) from endpoints.

<details>
<summary>All 2 places</summary>

- [src/routes/(v2)/v2/app-error/json/+server.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/app-error/json/%2Bserver.ts#L5)
- [src/routes/(v2)/v2/app-error/plain/+server.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/app-error/plain/%2Bserver.ts#L5)

</details>

### 2. Warning: `SVELTEKIT-012`, 1 place

| | |
|---|---|
| Rule | `SVELTEKIT-012` ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2717-L2722)) |
| Severity | Warning |
| Library | `@sveltejs/kit` 3.0.0 |
| Review | Confirmed by reading the code |

**Problem.** invalidateAll() is deprecated in SvelteKit 3 because it resets page.state; refreshAll() does not.

**Fix.** Use refreshAll() from '$app/navigation'.

<details>
<summary>The place</summary>

- [src/lib/client/superForm.ts:2106](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/lib/client/superForm.ts#L2106)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 97 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **101** | |

<details>
<summary>All 101 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTEKIT-002` | [src/routes/(v1)/+page.server.ts:110](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v1%29/%2Bpage.server.ts#L110) | A condition decides whether @sveltejs/kit#error runs |
| 2 | `SVELTEKIT-002` | [src/routes/(v1)/tests/multiselect-2/+page.server.ts:33](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v1%29/tests/multiselect-2/%2Bpage.server.ts#L33) | A condition decides whether @sveltejs/kit#error runs |
| 3 | `SVELTEKIT-013` | [src/lib/client/superForm.ts:1284](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/lib/client/superForm.ts#L1284) | A condition decides whether $app/navigation#goto runs |
| 4 | `SVELTEKIT-014` | [src/lib/client/superForm.ts:1284](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/lib/client/superForm.ts#L1284) | A condition decides whether $app/navigation#goto runs |
| 5 | `VALIBOT-006` | [src/lib/adapters/valibot.ts:56](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/lib/adapters/valibot.ts#L56) | Cannot verify valibot#safeParseAsync ~run |
| 6 | `VALIBOT-007` | [src/routes/(v2)/v2/issue-366/schema.ts:17](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/issue-366/schema.ts#L17) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/routes/(v2)/v2/issue-366/schema.ts:18](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/issue-366/schema.ts#L18) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/routes/(v2)/v2/issue-366/schema.ts:19](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/issue-366/schema.ts#L19) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/routes/(v2)/v2/issue-366/schema.ts:34](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/issue-366/schema.ts#L34) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/routes/(v2)/v2/nested-validation-valibot/schema.ts:18](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/nested-validation-valibot/schema.ts#L18) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/routes/(v2)/v2/nested-validation-valibot/schema.ts:21](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/nested-validation-valibot/schema.ts#L21) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/routes/(v2)/v2/nested-validation-valibot/schema.ts:22](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/nested-validation-valibot/schema.ts#L22) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/routes/(v2)/v2/spa-action-2/classify/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/spa-action-2/classify/schema.ts#L4) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/routes/(v2)/v2/spa-clearonsubmit/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/spa-clearonsubmit/schema.ts#L4) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/routes/(v2)/v2/spa-clearonsubmit/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/spa-clearonsubmit/schema.ts#L5) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/routes/(v2)/v2/standard-schema/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/standard-schema/schema.ts#L5) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/routes/(v2)/v2/standard-schema/schema.ts:6](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/standard-schema/schema.ts#L6) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/routes/(v2)/v2/valibot-dates/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-dates/schema.ts#L5) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/routes/(v2)/v2/valibot-nullable/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-nullable/schema.ts#L4) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/routes/(v2)/v2/valibot-nullable/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-nullable/schema.ts#L5) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/routes/(v2)/v2/valibot-transform/schema.ts:3](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-transform/schema.ts#L3) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/routes/(v2)/v2/valibot/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot/schema.ts#L4) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/routes/(v2)/v2/valibot/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot/schema.ts#L5) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/tests/formData.test.ts:76](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/formData.test.ts#L76) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [src/tests/formData.test.ts:84](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/formData.test.ts#L84) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [src/tests/legacy/paths.test-d.ts:388](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/legacy/paths.test-d.ts#L388) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [src/tests/superValidate.test.ts:529](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L529) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [src/tests/superValidate.test.ts:530](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L530) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [src/tests/superValidate.test.ts:530](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L530) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [src/tests/superValidate.test.ts:531](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L531) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [src/tests/superValidate.test.ts:533](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L533) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [src/tests/superValidate.test.ts:576](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L576) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [src/tests/superValidate.test.ts:587](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L587) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [src/tests/superValidate.test.ts:1511](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L1511) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [src/tests/superValidate.test.ts:1512](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L1512) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [src/tests/superValidate.test.ts:1604](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L1604) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [src/tests/valibotTransform.test.ts:10](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L10) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [src/tests/valibotTransform.test.ts:29](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L29) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [src/tests/valibotTransform.test.ts:49](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L49) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [src/tests/valibotTransform.test.ts:66](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L66) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [src/tests/valibotTransform.test.ts:95](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L95) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [src/tests/valibotTransform.test.ts:96](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L96) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [src/tests/valibotTransform.test.ts:123](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L123) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-008` | [src/routes/(v2)/v2/issue-366/schema.ts:17](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/issue-366/schema.ts#L17) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [src/routes/(v2)/v2/issue-366/schema.ts:18](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/issue-366/schema.ts#L18) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [src/routes/(v2)/v2/issue-366/schema.ts:19](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/issue-366/schema.ts#L19) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [src/routes/(v2)/v2/issue-366/schema.ts:34](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/issue-366/schema.ts#L34) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [src/routes/(v2)/v2/nested-validation-valibot/schema.ts:18](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/nested-validation-valibot/schema.ts#L18) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [src/routes/(v2)/v2/nested-validation-valibot/schema.ts:21](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/nested-validation-valibot/schema.ts#L21) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [src/routes/(v2)/v2/nested-validation-valibot/schema.ts:22](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/nested-validation-valibot/schema.ts#L22) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [src/routes/(v2)/v2/spa-action-2/classify/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/spa-action-2/classify/schema.ts#L4) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [src/routes/(v2)/v2/spa-clearonsubmit/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/spa-clearonsubmit/schema.ts#L4) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [src/routes/(v2)/v2/spa-clearonsubmit/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/spa-clearonsubmit/schema.ts#L5) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [src/routes/(v2)/v2/standard-schema/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/standard-schema/schema.ts#L5) | Unresolved argument of valibot#pipe |
| 55 | `VALIBOT-008` | [src/routes/(v2)/v2/standard-schema/schema.ts:6](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/standard-schema/schema.ts#L6) | Unresolved argument of valibot#pipe |
| 56 | `VALIBOT-008` | [src/routes/(v2)/v2/valibot-dates/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-dates/schema.ts#L5) | Unresolved argument of valibot#pipe |
| 57 | `VALIBOT-008` | [src/routes/(v2)/v2/valibot-nullable/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-nullable/schema.ts#L4) | Unresolved argument of valibot#pipe |
| 58 | `VALIBOT-008` | [src/routes/(v2)/v2/valibot-nullable/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-nullable/schema.ts#L5) | Unresolved argument of valibot#pipe |
| 59 | `VALIBOT-008` | [src/routes/(v2)/v2/valibot-transform/schema.ts:3](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-transform/schema.ts#L3) | Unresolved argument of valibot#pipe |
| 60 | `VALIBOT-008` | [src/routes/(v2)/v2/valibot/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot/schema.ts#L4) | Unresolved argument of valibot#pipe |
| 61 | `VALIBOT-008` | [src/routes/(v2)/v2/valibot/schema.ts:5](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot/schema.ts#L5) | Unresolved argument of valibot#pipe |
| 62 | `VALIBOT-008` | [src/tests/formData.test.ts:76](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/formData.test.ts#L76) | Unresolved argument of valibot#pipe |
| 63 | `VALIBOT-008` | [src/tests/formData.test.ts:84](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/formData.test.ts#L84) | Unresolved argument of valibot#pipe |
| 64 | `VALIBOT-008` | [src/tests/legacy/paths.test-d.ts:388](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/legacy/paths.test-d.ts#L388) | Unresolved argument of valibot#pipe |
| 65 | `VALIBOT-008` | [src/tests/superValidate.test.ts:529](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L529) | Unresolved argument of valibot#pipe |
| 66 | `VALIBOT-008` | [src/tests/superValidate.test.ts:530](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L530) | Unresolved argument of valibot#pipe |
| 67 | `VALIBOT-008` | [src/tests/superValidate.test.ts:530](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L530) | Unresolved argument of valibot#pipe |
| 68 | `VALIBOT-008` | [src/tests/superValidate.test.ts:531](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L531) | Unresolved argument of valibot#pipe |
| 69 | `VALIBOT-008` | [src/tests/superValidate.test.ts:533](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L533) | Unresolved argument of valibot#pipe |
| 70 | `VALIBOT-008` | [src/tests/superValidate.test.ts:576](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L576) | Unresolved argument of valibot#pipe |
| 71 | `VALIBOT-008` | [src/tests/superValidate.test.ts:587](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L587) | Unresolved argument of valibot#pipe |
| 72 | `VALIBOT-008` | [src/tests/superValidate.test.ts:1511](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L1511) | Unresolved argument of valibot#pipe |
| 73 | `VALIBOT-008` | [src/tests/superValidate.test.ts:1512](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L1512) | Unresolved argument of valibot#pipe |
| 74 | `VALIBOT-008` | [src/tests/superValidate.test.ts:1604](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L1604) | Unresolved argument of valibot#pipe |
| 75 | `VALIBOT-008` | [src/tests/valibotTransform.test.ts:10](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L10) | Unresolved argument of valibot#pipe |
| 76 | `VALIBOT-008` | [src/tests/valibotTransform.test.ts:29](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L29) | Unresolved argument of valibot#pipe |
| 77 | `VALIBOT-008` | [src/tests/valibotTransform.test.ts:49](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L49) | Unresolved argument of valibot#pipe |
| 78 | `VALIBOT-008` | [src/tests/valibotTransform.test.ts:66](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L66) | Unresolved argument of valibot#pipe |
| 79 | `VALIBOT-008` | [src/tests/valibotTransform.test.ts:95](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L95) | Unresolved argument of valibot#pipe |
| 80 | `VALIBOT-008` | [src/tests/valibotTransform.test.ts:96](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L96) | Unresolved argument of valibot#pipe |
| 81 | `VALIBOT-008` | [src/tests/valibotTransform.test.ts:123](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L123) | Unresolved argument of valibot#pipe |
| 82 | `VALIBOT-009` | [src/tests/superValidate.test.ts:533](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L533) | Unresolved argument of valibot#regex |
| 83 | `VALIBOT-010` | [src/tests/superValidate.test.ts:579](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L579) | Unresolved argument of valibot#maxSize |
| 84 | `VALIBOT-010` | [src/tests/superValidate.test.ts:593](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L593) | Unresolved argument of valibot#maxSize |
| 85 | `VALIBOT-013` | [src/tests/valibotTransform.test.ts:29](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L29) | Unresolved argument of valibot#transform |
| 86 | `VALIBOT-013` | [src/tests/valibotTransform.test.ts:49](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L49) | Unresolved argument of valibot#transform |
| 87 | `VALIBOT-013` | [src/tests/valibotTransform.test.ts:66](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L66) | Unresolved argument of valibot#transform |
| 88 | `VALIBOT-013` | [src/tests/valibotTransform.test.ts:96](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L96) | Unresolved argument of valibot#transform |
| 89 | `VALIBOT-013` | [src/tests/valibotTransform.test.ts:123](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L123) | Unresolved argument of valibot#transform |
| 90 | `VALIBOT-015` | [src/routes/(v2)/v2/nested-validation-valibot/schema.ts:19](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/nested-validation-valibot/schema.ts#L19) | Cannot verify valibot#array ~run |
| 91 | `VALIBOT-015` | [src/routes/(v2)/v2/valibot-nullable/schema.ts:4](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-nullable/schema.ts#L4) | Cannot verify valibot#nullable ~run |
| 92 | `VALIBOT-015` | [src/routes/(v2)/v2/valibot-transform/schema.ts:8](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/routes/%28v2%29/v2/valibot-transform/schema.ts#L8) | Cannot verify valibot#optional ~run |
| 93 | `VALIBOT-015` | [src/tests/legacy/paths.test-d.ts:387](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/legacy/paths.test-d.ts#L387) | Cannot verify valibot#nullish ~run |
| 94 | `VALIBOT-015` | [src/tests/superValidate.test.ts:528](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L528) | Cannot verify valibot#optional ~run |
| 95 | `VALIBOT-015` | [src/tests/superValidate.test.ts:530](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L530) | Cannot verify valibot#array ~run |
| 96 | `VALIBOT-015` | [src/tests/superValidate.test.ts:532](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L532) | Cannot verify valibot#optional ~run |
| 97 | `VALIBOT-015` | [src/tests/superValidate.test.ts:533](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L533) | Cannot verify valibot#optional ~run |
| 98 | `VALIBOT-015` | [src/tests/superValidate.test.ts:534](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L534) | Cannot verify valibot#nullable ~run |
| 99 | `VALIBOT-015` | [src/tests/superValidate.test.ts:557](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L557) | Cannot verify valibot#optional ~run |
| 100 | `VALIBOT-015` | [src/tests/valibotTransform.test.ts:93](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/valibotTransform.test.ts#L93) | Cannot verify valibot#array ~run |
| 101 | `YUP-002` | [src/tests/superValidate.test.ts:216](https://github.com/ciscoheat/sveltekit-superforms/blob/8b26bb2c561fce492d41b528d2519bbcee1770ad/src/tests/superValidate.test.ts#L216) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 299 | 0 | 0 |
| `valibot` | 1.5.0 | 0 | 53 | 96 | 0 |
| `@sveltejs/kit` | 2.12.0, 2.70.3, 3.0.0 | 3 | 23 | 4 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 15 |
| `yup` | 1.7.1 | 0 | 0 | 1 | 0 |
| `i18next` | 25.10.10 | 0 | 0 | 0 | 0 |
| `svelte` | 5.57.1 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21, 8.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **375** | **101** | **15** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 14 | 2 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 9 | 0 | 0 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 2 | 0 | 0 | 0 |
| [`SVELTEKIT-012`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2717-L2722) | 1 | 0 | 0 | 0 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 0 | 1 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 0 | 1 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 38 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 38 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 15 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 5 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 5 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 11 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 30 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 7 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 6 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 1 | 0 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-020`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 12 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-022`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 12 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 21 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 91 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-036`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054) | 0 | 4 | 0 | 0 |
| [`ZOD-038`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054) | 0 | 4 | 0 | 0 |
| [`ZOD-040`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 126 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.12.0, 2.70.3 (rules cover 3.x), `i18next` 25.10.10 (rules cover 27.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `svelte`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@exodus/schemasafe`, `@standard-schema/spec`, `@sveltejs/adapter-vercel`, `@sveltejs/load-config`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@types/json-schema`, `@types/node`, `@types/throttle-debounce`, `@types/uuid`, `@typeschema/class-validator`, `@valibot/i18n`, `@valibot/to-json-schema`, `@vinejs/vine`, `arktype`, `class-validator`, `decimal.js`, `devalue`, `effect`, `eslint`, `eslint-config-prettier`, `eslint-plugin-dci-lint`, `eslint-plugin-svelte`, `esm-env`, `globals`, `joi`, `json-schema-to-ts`, `memoize-weak`, `only-allow`, `prettier`, `prettier-plugin-svelte`, `publint`, `sass`, `superstruct`, `svelte-check`, `svelte-french-toast`, `sveltekit-flash-message`, `sveltekit-rate-limiter`, `throttle-debounce`, `ts-deepmerge`, `tslib`, `typebox`, `typescript`, `typescript-eslint`, `uuid`, `zod-v3-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ciscoheat/sveltekit-superforms.git
cd sveltekit-superforms
git checkout 8b26bb2c561fce492d41b528d2519bbcee1770ad
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
