# relayrunner/relayrunner

The scan reported no problems. 264 of the 3,041 checks stayed open.

| | |
|---|---|
| Project | [relayrunner/relayrunner](https://github.com/relayrunner/relayrunner) |
| Commit | [`ccb1ff1`](https://github.com/relayrunner/relayrunner/tree/ccb1ff198dceff89b446e42d1812efa9cd54b01c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,302 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,041 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,760 | The code follows the rule |
| Open | 264 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **3,041** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [relayrunner__relayrunner.csv](relayrunner__relayrunner.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 242 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 22 | It is added in a way that the source does not show completely. |
| **Total** | **264** | |

<details>
<summary>All 264 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [apps/api/src/auth/auth.ts:74](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/auth/auth.ts#L74) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-005` | [apps/api/src/ingest/job-timings.ts:203](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-timings.ts#L203) | Unresolved argument of drizzle-orm#sql.join |
| 3 | `DRIZZLE-005` | [apps/api/src/reports/breakdown.ts:330](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/breakdown.ts#L330) | A condition decides whether drizzle-orm#sql.join runs |
| 4 | `DRIZZLE-005` | [apps/api/src/reports/job-times.ts:779](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/job-times.ts#L779) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [apps/api/src/reports/pull-request-minutes.ts:59](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/pull-request-minutes.ts#L59) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-005` | [apps/api/src/reports/run-filters.ts:35](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/run-filters.ts#L35) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-005` | [apps/api/src/reports/run-filters.ts:77](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/run-filters.ts#L77) | A condition decides whether drizzle-orm#sql.join runs |
| 8 | `DRIZZLE-005` | [apps/api/src/reports/run-filters.ts:78](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/run-filters.ts#L78) | A condition decides whether drizzle-orm#sql.join runs |
| 9 | `DRIZZLE-005` | [apps/api/src/reports/runner-rates.ts:78](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/runner-rates.ts#L78) | A condition decides whether drizzle-orm#sql.join runs |
| 10 | `DRIZZLE-005` | [apps/api/src/reports/runner-report.ts:159](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/runner-report.ts#L159) | A condition decides whether drizzle-orm#sql.join runs |
| 11 | `DRIZZLE-005` | [apps/api/src/reports/signals.ts:315](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/signals.ts#L315) | A condition decides whether drizzle-orm#sql.join runs |
| 12 | `DRIZZLE-006` | [apps/api/src/auth/auth.ts:174](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/auth/auth.ts#L174) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 13 | `DRIZZLE-006` | [apps/api/src/machines/machines.test.ts:457](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/machines/machines.test.ts#L457) | Unresolved argument of drizzle-orm/d1#drizzle |
| 14 | `DRIZZLE-006` | [apps/api/src/machines/machines.test.ts:492](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/machines/machines.test.ts#L492) | Unresolved argument of drizzle-orm/d1#drizzle |
| 15 | `DRIZZLE-006` | [apps/api/src/machines/machines.test.ts:534](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/machines/machines.test.ts#L534) | Unresolved argument of drizzle-orm/d1#drizzle |
| 16 | `DRIZZLE-006` | [apps/api/src/machines/machines.test.ts:553](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/machines/machines.test.ts#L553) | Unresolved argument of drizzle-orm/d1#drizzle |
| 17 | `DRIZZLE-006` | [apps/api/src/machines/machines.test.ts:570](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/machines/machines.test.ts#L570) | Unresolved argument of drizzle-orm/d1#drizzle |
| 18 | `DRIZZLE-006` | [apps/api/src/machines/machines.test.ts:596](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/machines/machines.test.ts#L596) | Unresolved argument of drizzle-orm/d1#drizzle |
| 19 | `DRIZZLE-006` | [apps/api/src/routing/retries.test.ts:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/routing/retries.test.ts#L122) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 20 | `DRIZZLE-008` | [apps/api/src/ingest/job-counts.ts:38](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-counts.ts#L38) | Unresolved argument of drizzle-orm#sql.raw |
| 21 | `DRIZZLE-008` | [apps/api/src/ingest/job-detail.ts:141](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-detail.ts#L141) | Unresolved argument of drizzle-orm#sql.raw |
| 22 | `DRIZZLE-008` | [apps/api/src/ingest/job-rollup-rows.ts:172](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-rollup-rows.ts#L172) | Unresolved argument of drizzle-orm#sql.raw |
| 23 | `DRIZZLE-008` | [apps/api/src/ingest/job-rollup.test.ts:590](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-rollup.test.ts#L590) | Unresolved argument of drizzle-orm#sql.raw |
| 24 | `DRIZZLE-008` | [apps/api/src/ingest/job-rollup.ts:166](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-rollup.ts#L166) | Unresolved argument of drizzle-orm#sql.raw |
| 25 | `DRIZZLE-008` | [apps/api/src/ingest/job-timings.ts:208](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-timings.ts#L208) | Unresolved argument of drizzle-orm#sql.raw |
| 26 | `DRIZZLE-008` | [apps/api/src/ingest/runner-waits.ts:141](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/runner-waits.ts#L141) | Unresolved argument of drizzle-orm#sql.raw |
| 27 | `DRIZZLE-008` | [apps/api/src/reports/breakdown.ts:323](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/breakdown.ts#L323) | Unresolved argument of drizzle-orm#sql.raw |
| 28 | `DRIZZLE-008` | [apps/api/src/reports/signals.ts:300](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/signals.ts#L300) | Unresolved argument of drizzle-orm#sql.raw |
| 29 | `DRIZZLE-018` | [apps/api/src/github/github-runners.test.ts:514](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/github/github-runners.test.ts#L514) | Unresolved argument of drizzle-orm/d1#drizzle |
| 30 | `DRIZZLE-018` | [apps/api/src/ingest/job-report-days.test.ts:502](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-report-days.test.ts#L502) | Unresolved argument of drizzle-orm/d1#drizzle |
| 31 | `DRIZZLE-018` | [apps/api/src/operator/operator-pings.ts:772](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/operator/operator-pings.ts#L772) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 32 | `DRIZZLE-018` | [apps/api/src/providers/prices/price-check.ts:292](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/providers/prices/price-check.ts#L292) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 33 | `DRIZZLE-018` | [apps/api/src/providers/prices/price-check.ts:296](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/providers/prices/price-check.ts#L296) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 34 | `DRIZZLE-018` | [apps/api/src/providers/prices/price-check.ts:306](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/providers/prices/price-check.ts#L306) | Unresolved argument of drizzle-orm/d1#drizzle |
| 35 | `DRIZZLE-018` | [apps/api/src/reports/job-estimates.test.ts:487](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/job-estimates.test.ts#L487) | Unresolved argument of drizzle-orm/d1#drizzle |
| 36 | `DRIZZLE-018` | [apps/api/src/reports/job-estimates.test.ts:488](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/job-estimates.test.ts#L488) | Unresolved argument of drizzle-orm/d1#drizzle |
| 37 | `DRIZZLE-018` | [apps/api/src/reports/job-estimates.test.ts:489](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/job-estimates.test.ts#L489) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 38 | `DRIZZLE-018` | [apps/api/src/reports/job-times.test.ts:281](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/job-times.test.ts#L281) | Unresolved argument of drizzle-orm/d1#drizzle |
| 39 | `DRIZZLE-018` | [apps/api/src/reports/provider-report.test.ts:93](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/provider-report.test.ts#L93) | Unresolved argument of drizzle-orm/d1#drizzle |
| 40 | `DRIZZLE-018` | [apps/api/src/reports/provider-report.test.ts:207](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/provider-report.test.ts#L207) | Unresolved argument of drizzle-orm/d1#drizzle |
| 41 | `DRIZZLE-018` | [apps/api/src/reports/provider-report.test.ts:267](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/provider-report.test.ts#L267) | Unresolved argument of drizzle-orm/d1#drizzle |
| 42 | `DRIZZLE-018` | [apps/api/src/reports/pull-request-minutes.test.ts:115](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/pull-request-minutes.test.ts#L115) | Unresolved argument of drizzle-orm/d1#drizzle |
| 43 | `DRIZZLE-018` | [apps/api/src/reports/pull-request-minutes.test.ts:116](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/pull-request-minutes.test.ts#L116) | Unresolved argument of drizzle-orm/d1#drizzle |
| 44 | `DRIZZLE-018` | [apps/api/src/reports/routed-jobs.test.ts:161](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/routed-jobs.test.ts#L161) | Unresolved argument of drizzle-orm/d1#drizzle |
| 45 | `DRIZZLE-018` | [apps/api/src/reports/routed-jobs.test.ts:242](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/routed-jobs.test.ts#L242) | Unresolved argument of drizzle-orm/d1#drizzle |
| 46 | `DRIZZLE-018` | [apps/api/src/reports/router-flow.test.ts:114](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/router-flow.test.ts#L114) | Unresolved argument of drizzle-orm/d1#drizzle |
| 47 | `DRIZZLE-018` | [apps/api/src/reports/router-setup.test.ts:164](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/router-setup.test.ts#L164) | Unresolved argument of drizzle-orm/d1#drizzle |
| 48 | `DRIZZLE-018` | [apps/api/src/reports/runner-report.test.ts:72](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/runner-report.test.ts#L72) | Unresolved argument of drizzle-orm/d1#drizzle |
| 49 | `DRIZZLE-018` | [apps/api/src/reports/runs.test.ts:91](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/runs.test.ts#L91) | Unresolved argument of drizzle-orm/d1#drizzle |
| 50 | `DRIZZLE-018` | [apps/api/src/reports/workflow-compare.test.ts:78](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/reports/workflow-compare.test.ts#L78) | Unresolved argument of drizzle-orm/d1#drizzle |
| 51 | `DRIZZLE-018` | [apps/api/src/routes/machines/enroll.ts:150](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/routes/machines/enroll.ts#L150) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 52 | `DRIZZLE-022` | [apps/api/src/ingest/job-counts.test.ts:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/ingest/job-counts.test.ts#L129) | Cannot verify drizzle-orm/d1#drizzle set |
| 53 | `DRIZZLE-022` | [apps/api/src/providers/prices/price-check.ts:296](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/providers/prices/price-check.ts#L296) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 54 | `JOSE-005` | [apps/api/src/auth/workload-grant.ts:120](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/api/src/auth/workload-grant.ts#L120) | Unresolved argument of jose#decodeJwt |
| 55 | `STRIPE-002` | [packages/billing/src/stripe.ts:55](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/packages/billing/src/stripe.ts#L55) | Unresolved argument of stripe#default |
| 56 | `STRIPE-011` | [packages/billing/src/webhook.ts:31](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/packages/billing/src/webhook.ts#L31) | Unresolved argument of stripe#default |
| 57 | `STRIPE-012` | [packages/billing/src/webhook.ts:31](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/packages/billing/src/webhook.ts#L31) | Unresolved argument of stripe#default |
| 58 | `STRIPE-013` | [packages/billing/src/webhook.ts:31](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/packages/billing/src/webhook.ts#L31) | Unresolved argument of stripe#default |
| 59 | `TQ-QUERY-001` | [apps/web/src/lib/public-repos.ts:29](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/public-repos.ts#L29) | Unresolved argument of @tanstack/react-query#useQuery |
| 60 | `TQ-QUERY-001` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:123](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L123) | Unresolved argument of @tanstack/react-query#useQuery |
| 61 | `TQ-QUERY-001` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:125](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L125) | Unresolved argument of @tanstack/react-query#useQuery |
| 62 | `TQ-QUERY-001` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:343](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L343) | Unresolved argument of @tanstack/react-query#useQuery |
| 63 | `TQ-QUERY-001` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L122) | Unresolved argument of @tanstack/react-query#useQuery |
| 64 | `TQ-QUERY-001` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:128](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L128) | Unresolved argument of @tanstack/react-query#useQuery |
| 65 | `TQ-QUERY-001` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L129) | Unresolved argument of @tanstack/react-query#useQuery |
| 66 | `TQ-QUERY-001` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:183](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L183) | Unresolved argument of @tanstack/react-query#useQuery |
| 67 | `TQ-QUERY-006` | [apps/web/src/components/job-estimates.tsx:40](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-estimates.tsx#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 68 | `TQ-QUERY-006` | [apps/web/src/components/job-list.tsx:381](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-list.tsx#L381) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 69 | `TQ-QUERY-006` | [apps/web/src/components/run-filters.tsx:94](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-filters.tsx#L94) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 70 | `TQ-QUERY-006` | [apps/web/src/components/run-sheet.tsx:166](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L166) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 71 | `TQ-QUERY-006` | [apps/web/src/features/provider/usage-methods.tsx:33](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/features/provider/usage-methods.tsx#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 72 | `TQ-QUERY-006` | [apps/web/src/lib/machines.ts:171](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/machines.ts#L171) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 73 | `TQ-QUERY-006` | [apps/web/src/lib/public-repos.ts:29](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/public-repos.ts#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 74 | `TQ-QUERY-006` | [apps/web/src/lib/query.ts:39](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L39) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 75 | `TQ-QUERY-006` | [apps/web/src/lib/query.ts:55](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L55) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 76 | `TQ-QUERY-006` | [apps/web/src/lib/query.ts:68](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 77 | `TQ-QUERY-006` | [apps/web/src/lib/query.ts:82](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L82) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 78 | `TQ-QUERY-006` | [apps/web/src/lib/query.ts:104](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 79 | `TQ-QUERY-006` | [apps/web/src/lib/query.ts:111](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L111) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 80 | `TQ-QUERY-006` | [apps/web/src/lib/workspace-setup.ts:26](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/workspace-setup.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 81 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/history.tsx:252](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/history.tsx#L252) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 82 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/providers.index.tsx:121](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/providers.index.tsx#L121) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 83 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:123](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L123) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 84 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:125](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L125) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 85 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:132](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L132) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 86 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:137](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L137) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 87 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:142](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L142) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 88 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:343](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L343) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 89 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L122) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 90 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:128](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L128) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 91 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L129) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 92 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:183](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L183) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 93 | `TQ-QUERY-006` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:222](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L222) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 94 | `TQ-QUERY-008` | [apps/web/src/lib/query.ts:104](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 95 | `TQ-QUERY-008` | [apps/web/src/lib/query.ts:111](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L111) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 96 | `TQ-QUERY-012` | [apps/web/src/components/job-estimates.tsx:40](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-estimates.tsx#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 97 | `TQ-QUERY-012` | [apps/web/src/components/job-list.tsx:381](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-list.tsx#L381) | Cannot verify @tanstack/react-query#useQuery enabled |
| 98 | `TQ-QUERY-012` | [apps/web/src/components/run-filters.tsx:94](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-filters.tsx#L94) | Cannot verify @tanstack/react-query#useQuery enabled |
| 99 | `TQ-QUERY-012` | [apps/web/src/components/run-sheet.tsx:166](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L166) | Cannot verify @tanstack/react-query#useQuery enabled |
| 100 | `TQ-QUERY-012` | [apps/web/src/components/run-sheet.tsx:455](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L455) | Cannot verify @tanstack/react-query#useQuery enabled |
| 101 | `TQ-QUERY-012` | [apps/web/src/components/workspace-menu.tsx:56](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/workspace-menu.tsx#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 102 | `TQ-QUERY-012` | [apps/web/src/features/provider/usage-methods.tsx:33](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/features/provider/usage-methods.tsx#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 103 | `TQ-QUERY-012` | [apps/web/src/lib/machines.ts:171](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/machines.ts#L171) | Cannot verify @tanstack/react-query#useQuery enabled |
| 104 | `TQ-QUERY-012` | [apps/web/src/lib/public-repos.ts:29](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/public-repos.ts#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 105 | `TQ-QUERY-012` | [apps/web/src/lib/query.ts:55](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 106 | `TQ-QUERY-012` | [apps/web/src/lib/query.ts:68](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 107 | `TQ-QUERY-012` | [apps/web/src/lib/query.ts:104](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 108 | `TQ-QUERY-012` | [apps/web/src/lib/query.ts:111](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L111) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 109 | `TQ-QUERY-012` | [apps/web/src/lib/workspace-setup.ts:26](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/workspace-setup.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 110 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/history.tsx:252](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/history.tsx#L252) | Cannot verify @tanstack/react-query#useQuery enabled |
| 111 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/providers.index.tsx:121](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/providers.index.tsx#L121) | Cannot verify @tanstack/react-query#useQuery enabled |
| 112 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:123](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L123) | Cannot verify @tanstack/react-query#useQuery enabled |
| 113 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:125](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L125) | Cannot verify @tanstack/react-query#useQuery enabled |
| 114 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:132](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L132) | Cannot verify @tanstack/react-query#useQuery enabled |
| 115 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:137](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L137) | Cannot verify @tanstack/react-query#useQuery enabled |
| 116 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:142](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L142) | Cannot verify @tanstack/react-query#useQuery enabled |
| 117 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:343](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L343) | Cannot verify @tanstack/react-query#useQuery enabled |
| 118 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L122) | Cannot verify @tanstack/react-query#useQuery enabled |
| 119 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:128](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L128) | Cannot verify @tanstack/react-query#useQuery enabled |
| 120 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L129) | Cannot verify @tanstack/react-query#useQuery enabled |
| 121 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:183](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L183) | Cannot verify @tanstack/react-query#useQuery enabled |
| 122 | `TQ-QUERY-012` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:222](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L222) | Cannot verify @tanstack/react-query#useQuery enabled |
| 123 | `TQ-QUERY-014` | [apps/web/src/components/job-estimates.tsx:40](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-estimates.tsx#L40) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 124 | `TQ-QUERY-014` | [apps/web/src/components/job-list.tsx:381](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-list.tsx#L381) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 125 | `TQ-QUERY-014` | [apps/web/src/components/run-filters.tsx:94](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-filters.tsx#L94) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 126 | `TQ-QUERY-014` | [apps/web/src/components/run-sheet.tsx:166](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L166) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 127 | `TQ-QUERY-014` | [apps/web/src/features/provider/usage-methods.tsx:33](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/features/provider/usage-methods.tsx#L33) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 128 | `TQ-QUERY-014` | [apps/web/src/lib/machines.ts:171](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/machines.ts#L171) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 129 | `TQ-QUERY-014` | [apps/web/src/lib/public-repos.ts:29](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/public-repos.ts#L29) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 130 | `TQ-QUERY-014` | [apps/web/src/lib/query.ts:55](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L55) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 131 | `TQ-QUERY-014` | [apps/web/src/lib/query.ts:68](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L68) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 132 | `TQ-QUERY-014` | [apps/web/src/lib/query.ts:104](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 133 | `TQ-QUERY-014` | [apps/web/src/lib/query.ts:111](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L111) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 134 | `TQ-QUERY-014` | [apps/web/src/lib/workspace-setup.ts:26](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/workspace-setup.ts#L26) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 135 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/history.tsx:252](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/history.tsx#L252) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 136 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/providers.index.tsx:121](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/providers.index.tsx#L121) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 137 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:123](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L123) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 138 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:125](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L125) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 139 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:132](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L132) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 140 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:137](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L137) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 141 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:142](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L142) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 142 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:343](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L343) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 143 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L122) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 144 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:128](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L128) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 145 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L129) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 146 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:183](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L183) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 147 | `TQ-QUERY-014` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:222](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L222) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 148 | `TQ-QUERY-015` | [apps/web/src/components/job-estimates.tsx:40](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-estimates.tsx#L40) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 149 | `TQ-QUERY-015` | [apps/web/src/components/job-list.tsx:381](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-list.tsx#L381) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 150 | `TQ-QUERY-015` | [apps/web/src/components/run-filters.tsx:94](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-filters.tsx#L94) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 151 | `TQ-QUERY-015` | [apps/web/src/components/run-sheet.tsx:166](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L166) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 152 | `TQ-QUERY-015` | [apps/web/src/features/provider/usage-methods.tsx:33](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/features/provider/usage-methods.tsx#L33) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 153 | `TQ-QUERY-015` | [apps/web/src/lib/machines.ts:171](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/machines.ts#L171) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 154 | `TQ-QUERY-015` | [apps/web/src/lib/public-repos.ts:29](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/public-repos.ts#L29) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 155 | `TQ-QUERY-015` | [apps/web/src/lib/query.ts:55](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L55) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 156 | `TQ-QUERY-015` | [apps/web/src/lib/query.ts:68](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L68) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 157 | `TQ-QUERY-015` | [apps/web/src/lib/query.ts:104](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 158 | `TQ-QUERY-015` | [apps/web/src/lib/query.ts:111](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L111) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 159 | `TQ-QUERY-015` | [apps/web/src/lib/workspace-setup.ts:26](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/workspace-setup.ts#L26) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 160 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/history.tsx:252](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/history.tsx#L252) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 161 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/providers.index.tsx:121](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/providers.index.tsx#L121) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 162 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:123](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L123) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 163 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:125](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L125) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 164 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:132](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L132) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 165 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:137](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L137) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 166 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:142](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L142) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 167 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:343](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L343) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 168 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L122) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 169 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:128](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L128) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 170 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L129) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 171 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:183](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L183) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 172 | `TQ-QUERY-015` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:222](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L222) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 173 | `TQ-QUERY-016` | [apps/web/src/components/job-estimates.tsx:40](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-estimates.tsx#L40) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 174 | `TQ-QUERY-016` | [apps/web/src/components/job-list.tsx:381](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-list.tsx#L381) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 175 | `TQ-QUERY-016` | [apps/web/src/components/run-filters.tsx:94](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-filters.tsx#L94) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 176 | `TQ-QUERY-016` | [apps/web/src/components/run-sheet.tsx:166](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L166) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 177 | `TQ-QUERY-016` | [apps/web/src/features/provider/usage-methods.tsx:33](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/features/provider/usage-methods.tsx#L33) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 178 | `TQ-QUERY-016` | [apps/web/src/lib/machines.ts:171](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/machines.ts#L171) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 179 | `TQ-QUERY-016` | [apps/web/src/lib/public-repos.ts:29](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/public-repos.ts#L29) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 180 | `TQ-QUERY-016` | [apps/web/src/lib/query.ts:55](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L55) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 181 | `TQ-QUERY-016` | [apps/web/src/lib/query.ts:68](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L68) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 182 | `TQ-QUERY-016` | [apps/web/src/lib/query.ts:104](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 183 | `TQ-QUERY-016` | [apps/web/src/lib/query.ts:111](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L111) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 184 | `TQ-QUERY-016` | [apps/web/src/lib/workspace-setup.ts:26](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/workspace-setup.ts#L26) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 185 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/history.tsx:252](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/history.tsx#L252) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 186 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/providers.index.tsx:121](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/providers.index.tsx#L121) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 187 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:123](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L123) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 188 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:125](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L125) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 189 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:132](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L132) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 190 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:137](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L137) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 191 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:142](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L142) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 192 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:343](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L343) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 193 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L122) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 194 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:128](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L128) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 195 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L129) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 196 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:183](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L183) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 197 | `TQ-QUERY-016` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:222](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L222) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 198 | `TQ-QUERY-017` | [apps/web/src/components/job-estimates.tsx:40](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-estimates.tsx#L40) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 199 | `TQ-QUERY-017` | [apps/web/src/components/job-list.tsx:381](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-list.tsx#L381) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 200 | `TQ-QUERY-017` | [apps/web/src/components/run-filters.tsx:94](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-filters.tsx#L94) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 201 | `TQ-QUERY-017` | [apps/web/src/components/run-sheet.tsx:166](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L166) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 202 | `TQ-QUERY-017` | [apps/web/src/features/provider/usage-methods.tsx:33](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/features/provider/usage-methods.tsx#L33) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 203 | `TQ-QUERY-017` | [apps/web/src/lib/machines.ts:171](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/machines.ts#L171) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 204 | `TQ-QUERY-017` | [apps/web/src/lib/public-repos.ts:29](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/public-repos.ts#L29) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 205 | `TQ-QUERY-017` | [apps/web/src/lib/query.ts:55](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L55) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 206 | `TQ-QUERY-017` | [apps/web/src/lib/query.ts:68](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L68) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 207 | `TQ-QUERY-017` | [apps/web/src/lib/query.ts:104](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 208 | `TQ-QUERY-017` | [apps/web/src/lib/query.ts:111](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L111) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 209 | `TQ-QUERY-017` | [apps/web/src/lib/workspace-setup.ts:26](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/workspace-setup.ts#L26) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 210 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/history.tsx:252](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/history.tsx#L252) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 211 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/providers.index.tsx:121](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/providers.index.tsx#L121) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 212 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:123](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L123) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 213 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:125](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L125) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 214 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:132](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L132) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 215 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:137](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L137) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 216 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:142](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L142) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 217 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:343](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L343) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 218 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L122) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 219 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:128](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L128) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 220 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L129) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 221 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:183](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L183) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 222 | `TQ-QUERY-017` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:222](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L222) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 223 | `TQ-QUERY-019` | [apps/web/src/components/job-estimates.tsx:40](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-estimates.tsx#L40) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 224 | `TQ-QUERY-019` | [apps/web/src/components/job-list.tsx:381](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/job-list.tsx#L381) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 225 | `TQ-QUERY-019` | [apps/web/src/components/run-filters.tsx:94](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-filters.tsx#L94) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 226 | `TQ-QUERY-019` | [apps/web/src/components/run-sheet.tsx:166](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L166) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 227 | `TQ-QUERY-019` | [apps/web/src/features/provider/usage-methods.tsx:33](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/features/provider/usage-methods.tsx#L33) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 228 | `TQ-QUERY-019` | [apps/web/src/lib/machines.ts:171](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/machines.ts#L171) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 229 | `TQ-QUERY-019` | [apps/web/src/lib/public-repos.ts:29](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/public-repos.ts#L29) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 230 | `TQ-QUERY-019` | [apps/web/src/lib/query.ts:55](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L55) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 231 | `TQ-QUERY-019` | [apps/web/src/lib/query.ts:68](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L68) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 232 | `TQ-QUERY-019` | [apps/web/src/lib/query.ts:104](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 233 | `TQ-QUERY-019` | [apps/web/src/lib/query.ts:111](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/query.ts#L111) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 234 | `TQ-QUERY-019` | [apps/web/src/lib/workspace-setup.ts:26](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/lib/workspace-setup.ts#L26) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 235 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/history.tsx:252](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/history.tsx#L252) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 236 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/providers.index.tsx:121](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/providers.index.tsx#L121) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 237 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:123](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L123) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 238 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:125](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L125) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 239 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:132](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L132) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 240 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:137](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L137) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 241 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:142](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L142) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 242 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/router.tsx:343](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/router.tsx#L343) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 243 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:122](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L122) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 244 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:128](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L128) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 245 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:129](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L129) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 246 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:183](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L183) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 247 | `TQ-QUERY-019` | [apps/web/src/routes/\_authed/\_workspace/runners.tsx:222](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/runners.tsx#L222) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 248 | `TQ-ROUTER-004` | [apps/web/src/router.tsx:12](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/router.tsx#L12) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 249 | `TQ-ROUTER-005` | [apps/web/src/main.tsx:19](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/main.tsx#L19) | Cannot verify @tanstack/react-router#RouterProvider router |
| 250 | `TQ-ROUTER-008` | [apps/web/src/routes/\_\_root.tsx:11](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/__root.tsx#L11) | A condition decides whether @tanstack/react-router#redirect runs |
| 251 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed.tsx:17](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed.tsx#L17) | A condition decides whether @tanstack/react-router#redirect runs |
| 252 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed/\_workspace.tsx:177](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace.tsx#L177) | A condition decides whether @tanstack/react-router#redirect runs |
| 253 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed/\_workspace/provider.$provider.tsx:15](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/provider.%24provider.tsx#L15) | A condition decides whether @tanstack/react-router#redirect runs |
| 254 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed/\_workspace/settings.plan.tsx:14](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/settings.plan.tsx#L14) | A condition decides whether @tanstack/react-router#redirect runs |
| 255 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed/\_workspace/settings.providers.tsx:10](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/_authed/_workspace/settings.providers.tsx#L10) | A condition decides whether @tanstack/react-router#redirect runs |
| 256 | `TQ-ROUTER-008` | [apps/web/src/routes/agree.tsx:24](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/agree.tsx#L24) | A condition decides whether @tanstack/react-router#redirect runs |
| 257 | `TQ-ROUTER-008` | [apps/web/src/routes/login.tsx:27](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/routes/login.tsx#L27) | A condition decides whether @tanstack/react-router#redirect runs |
| 258 | `TQ-ROUTER-017` | [apps/web/src/components/run-sheet.tsx:69](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/run-sheet.tsx#L69) | Cannot verify @tanstack/react-router#Link preload |
| 259 | `TQ-ROUTER-017` | [apps/web/src/components/runner-panel-link.tsx:21](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/runner-panel-link.tsx#L21) | Cannot verify @tanstack/react-router#Link preload |
| 260 | `TQ-ROUTER-017` | [apps/web/src/components/workflow-link.tsx:31](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/workflow-link.tsx#L31) | Cannot verify @tanstack/react-router#Link preload |
| 261 | `TQ-TABLE-002` | [apps/web/src/components/ui/data-table.tsx:176](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/ui/data-table.tsx#L176) | Cannot verify @tanstack/react-table#useTable features |
| 262 | `TQ-TABLE-011` | [apps/web/src/components/ui/data-table.tsx:176](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/src/components/ui/data-table.tsx#L176) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 263 | `VITE-007` | [apps/web/vite.config.ts:30](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/apps/web/vite.config.ts#L30) | Unresolved argument of vite#loadEnv |
| 264 | `ZOD-027` | [packages/activity/src/events.ts:464](https://github.com/relayrunner/relayrunner/blob/ccb1ff198dceff89b446e42d1812efa9cd54b01c/packages/activity/src/events.ts#L464) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 0 | 1,078 | 52 | 0 |
| `zod` | 4.6.7 | 0 | 1,023 | 1 | 0 |
| `@tanstack/react-query` | 5.108.2 | 0 | 204 | 189 | 0 |
| `react` | 19.3.1 | 0 | 311 | 0 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 112 | 13 | 0 |
| `playwright` | 1.63.0 | 0 | 10 | 0 | 2 |
| `jose` | 6.2.15 | 0 | 7 | 1 | 1 |
| `stripe` | 23.2.0 | 0 | 3 | 4 | 1 |
| `@tanstack/react-table` | 9.3.1 | 0 | 4 | 2 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `hono` | 4.13.16 | 0 | 0 | 0 | 6 |
| `astro` | 7.4.10 | 0 | 5 | 0 | 0 |
| `better-auth` | 1.7.16 | 0 | 1 | 1 | 1 |
| `vite` | 8.3.7 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.4 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,760** | **264** | **17** |

<details>
<summary>Results by rule (93 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 1 | 0 | 0 |
| [`ASTRO-004`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L230-L258) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 109 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 3 | 10 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 40 | 8 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 3 | 9 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 668 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 237 | 23 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 4 | 2 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 14 | 0 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 6 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 0 | 2 |
| [`PLAYWRIGHT-006`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L181-L182) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 4 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 52 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 87 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 149 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 30 | 8 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 25 | 27 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 11 | 27 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 27 | 25 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 25 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 27 | 25 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 27 | 25 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 27 | 25 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 21 | 8 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 80 | 3 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 6 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 7 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 5 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 5 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 296 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 104 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 47 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 550 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `hono` 4.13.16 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anomaly/tear`, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/starlight`, `@better-auth/mcp`, `@better-auth/oauth-provider`, `@changesets/cli`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@fontsource-variable/hanken-grotesk`, `@fontsource-variable/jetbrains-mono`, `@fontsource/hanken-grotesk`, `@fontsource/jetbrains-mono`, `@modelcontextprotocol/server`, `@pierre/diffs`, `@resvg/resvg-js`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@tanstack/router-plugin`, `@types/node`, `@types/react`, `@types/react-dom`, `ajv`, `ajv-formats`, `aws4fetch`, `class-variance-authority`, `clsx`, `drizzle-kit`, `everystate`, `husky`, `knip`, `lint-staged`, `lucide-react`, `modal`, `modern-screenshot`, `oxc-parser`, `oxfmt`, `oxlint`, `posthog-js`, `radix-ui`, `recharts`, `satori`, `sharp`, `tailwind-merge`, `tw-animate-css`, `typescript`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/relayrunner/relayrunner.git
cd relayrunner
git checkout ccb1ff198dceff89b446e42d1812efa9cd54b01c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
