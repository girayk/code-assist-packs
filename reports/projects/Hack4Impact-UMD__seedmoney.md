# Hack4Impact-UMD/seedmoney

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Hack4Impact-UMD/seedmoney](https://github.com/Hack4Impact-UMD/seedmoney) |
| Commit | [`79d489e`](https://github.com/Hack4Impact-UMD/seedmoney/tree/79d489eacb761af890ef169444ed4cb7b9407b1b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 295 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,694 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 688 | The code follows the rule |
| Open | 51 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 953 | The rule does not concern this place or the installed version |
| **Total** | **1,694** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Hack4Impact-UMD__seedmoney.csv](Hack4Impact-UMD__seedmoney.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 2 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.29.1 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 2 places</summary>

- [src/components/application/steps/GardenStoryStep.tsx:140](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/components/application/steps/GardenStoryStep.tsx#L140)
- [src/components/application/steps/ReviewStep.tsx:215](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/components/application/steps/ReviewStep.tsx#L215)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 3 | Another function builds it. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **51** | |

<details>
<summary>All 51 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/apply/layout.tsx:1](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/app/apply/layout.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-HANDLER-001` | [src/app/api/ai-polish/route.ts:18](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/app/api/ai-polish/route.ts#L18) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [src/app/api/publish-campaigns/route.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/app/api/publish-campaigns/route.ts#L6) | Unresolved result flow for GET |
| 4 | `NEXT-HANDLER-001` | [src/app/api/webhooks/givebutter/route.ts:9](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/app/api/webhooks/givebutter/route.ts#L9) | Unresolved result flow for POST |
| 5 | `NEXT-IMAGE-001` | [src/components/application/ApplicationSidebar.tsx:256](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/components/application/ApplicationSidebar.tsx#L256) | Cannot verify next/image#default width, height |
| 6 | `NEXT-IMAGE-001` | [src/components/application/ApplicationSidebar.tsx:289](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/components/application/ApplicationSidebar.tsx#L289) | Cannot verify next/image#default width, height |
| 7 | `NEXT-ISR-001` | [src/app/api/ai-polish/route.ts:18](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/app/api/ai-polish/route.ts#L18) | Unsupported invocation path |
| 8 | `NEXT-ISR-001` | [src/app/api/publish-campaigns/route.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/app/api/publish-campaigns/route.ts#L6) | Unsupported invocation path |
| 9 | `NEXT-ISR-001` | [src/app/api/webhooks/givebutter/route.ts:9](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/app/api/webhooks/givebutter/route.ts#L9) | Unsupported invocation path |
| 10 | `NEXT-LINK-001` | [src/components/ButtonLink.tsx:18](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/components/ButtonLink.tsx#L18) | Cannot verify next/link#default href, as |
| 11 | `NEXT-LINK-001` | [src/components/application/ApplicationSidebar.tsx:131](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/components/application/ApplicationSidebar.tsx#L131) | Cannot verify next/link#default href, as |
| 12 | `NEXT-LINK-001` | [src/components/application/ApplicationSidebar.tsx:234](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/components/application/ApplicationSidebar.tsx#L234) | Cannot verify next/link#default href, as |
| 13 | `NEXT-RSC-001` | [src/app/apply/layout.tsx:1](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/app/apply/layout.tsx#L1) | Unresolved nested view calls |
| 14 | `SUPABASE-002` | [scripts/disable-recurring-givebutter.mjs:195](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/disable-recurring-givebutter.mjs#L195) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-002` | [scripts/space-givebutter-photos.mjs:139](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/space-givebutter-photos.mjs#L139) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-002` | [scripts/test-email-history-browser.mjs:15](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-email-history-browser.mjs#L15) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-002` | [scripts/test-email-queue-db.mjs:94](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-email-queue-db.mjs#L94) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-002` | [scripts/test-email-queue-db.mjs:95](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-email-queue-db.mjs#L95) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SUPABASE-002` | [scripts/test-standings-concurrency.mjs:76](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-standings-concurrency.mjs#L76) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-002` | [src/lib/supabase-service.ts:13](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/lib/supabase-service.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `SUPABASE-003` | [scripts/disable-recurring-givebutter.mjs:195](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/disable-recurring-givebutter.mjs#L195) | Unresolved argument of @supabase/supabase-js#createClient |
| 22 | `SUPABASE-003` | [scripts/space-givebutter-photos.mjs:139](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/space-givebutter-photos.mjs#L139) | Unresolved argument of @supabase/supabase-js#createClient |
| 23 | `SUPABASE-003` | [scripts/test-email-history-browser.mjs:15](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-email-history-browser.mjs#L15) | Unresolved argument of @supabase/supabase-js#createClient |
| 24 | `SUPABASE-003` | [scripts/test-email-queue-db.mjs:94](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-email-queue-db.mjs#L94) | Unresolved argument of @supabase/supabase-js#createClient |
| 25 | `SUPABASE-003` | [scripts/test-email-queue-db.mjs:95](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-email-queue-db.mjs#L95) | Unresolved argument of @supabase/supabase-js#createClient |
| 26 | `SUPABASE-003` | [scripts/test-standings-concurrency.mjs:76](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-standings-concurrency.mjs#L76) | Unresolved argument of @supabase/supabase-js#createClient |
| 27 | `SUPABASE-003` | [src/lib/supabase-service.ts:13](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/lib/supabase-service.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 28 | `SUPABASE-006` | [scripts/test-email-queue-db.mjs:94](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-email-queue-db.mjs#L94) | Cannot verify @supabase/supabase-js#createClient schema |
| 29 | `SUPABASE-006` | [scripts/test-email-queue-db.mjs:95](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/scripts/test-email-queue-db.mjs#L95) | Cannot verify @supabase/supabase-js#createClient schema |
| 30 | `TQ-QUERY-002` | [src/providers/QueryProvider.tsx:10](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/providers/QueryProvider.tsx#L10) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 31 | `TQ-QUERY-012` | [src/hooks/answers/useReadGardenStoryAnswers.ts:5](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/answers/useReadGardenStoryAnswers.ts#L5) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [src/hooks/campaign-image-records/useReadCampaignImageUrlsByCampaignIds.ts:9](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaign-image-records/useReadCampaignImageUrlsByCampaignIds.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [src/hooks/campaign-members/useReadCampaignsFromMembers.ts:7](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaign-members/useReadCampaignsFromMembers.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [src/hooks/campaigns/table/useReadApprovedCampaigns.ts:8](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaigns/table/useReadApprovedCampaigns.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [src/hooks/campaigns/table/useReadCampaignsNotApproved.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaigns/table/useReadCampaignsNotApproved.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [src/hooks/campaigns/table/useReadPreviousCampaigns.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaigns/table/useReadPreviousCampaigns.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [src/hooks/campaigns/table/useReadPreviousChallengeApplications.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaigns/table/useReadPreviousChallengeApplications.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [src/hooks/campaigns/useCampaignEditData.ts:8](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaigns/useCampaignEditData.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [src/hooks/campaigns/useReadAllCampaigns.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaigns/useReadAllCampaigns.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [src/hooks/campaigns/useReadCampaign.ts:7](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaigns/useReadCampaign.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [src/hooks/campaigns/useReadCampaignsByCompId.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/campaigns/useReadCampaignsByCompId.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [src/hooks/competition-metadata/useReadAllCompetitions.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/competition-metadata/useReadAllCompetitions.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [src/hooks/competition-metadata/useReadCompetitionById.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/competition-metadata/useReadCompetitionById.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [src/hooks/email/useEmailAudience.ts:9](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/email/useEmailAudience.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [src/hooks/email/useEmailHistory.ts:24](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/email/useEmailHistory.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-012` | [src/hooks/questions/useReadQuestion.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/questions/useReadQuestion.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 47 | `TQ-QUERY-012` | [src/hooks/transactions/useReadCampaignTransactions.ts:9](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/transactions/useReadCampaignTransactions.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [src/hooks/transactions/useReadTransactionsByCampaign.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/transactions/useReadTransactionsByCampaign.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [src/hooks/transactions/useReadTransactionsByCampaignIds.ts:11](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/transactions/useReadTransactionsByCampaignIds.ts#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [src/hooks/users/useIsExistingEmail.ts:20](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/users/useIsExistingEmail.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [src/hooks/users/useUserByAuthId.ts:6](https://github.com/Hack4Impact-UMD/seedmoney/blob/79d489eacb761af890ef169444ed4cb7b9407b1b/src/hooks/users/useUserByAuthId.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 253 | 13 | 944 |
| `@tanstack/react-query` | 5.90.21 | 0 | 224 | 22 | 0 |
| `react` | 19.2.3 | 0 | 203 | 0 | 0 |
| `@supabase/supabase-js` | 2.97.0 | 0 | 6 | 16 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 5 |
| `@tanstack/react-form` | 1.29.1 | 2 | 2 | 0 | 0 |
| `openai` | 6.34.0 | 0 | 0 | 0 | 4 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **688** | **51** | **953** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 19 | 0 | 360 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 35 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 379 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 44 | 0 | 36 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 17 | 1 | 22 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 26 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 31 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 3 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 30 | 3 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 40 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 37 | 1 | 22 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 43 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 38 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 49 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 121 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 7 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 7 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 5 | 2 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 2 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 43 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 26 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 5 | 21 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 26 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 43 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 26 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 26 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 26 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 2 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 2 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `openai` 6.34.0 (rules cover 7.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/lang-html`, `@codemirror/language`, `@emotion/cache`, `@emotion/react`, `@emotion/styled`, `@lezer/highlight`, `@lezer/html`, `@marsidev/react-turnstile`, `@mui/icons-material`, `@mui/material`, `@mui/material-nextjs`, `@mui/x-charts`, `@supabase/ssr`, `@tailwindcss/postcss`, `@tiptap/extension-image`, `@tiptap/extension-text-align`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@uiw/react-codemirror`, `@upstash/redis`, `dompurify`, `eslint`, `eslint-config-next`, `export-to-csv`, `fflate`, `html-validate`, `moment`, `postcss`, `qrcode.react`, `react-dropzone`, `react-easy-crop`, `sanitize-html`, `supabase`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Hack4Impact-UMD/seedmoney.git
cd seedmoney
git checkout 79d489eacb761af890ef169444ed4cb7b9407b1b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
