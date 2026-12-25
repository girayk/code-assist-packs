# sardarit-bd/retirement-waypoint

The scan reported 3 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [sardarit-bd/retirement-waypoint](https://github.com/sardarit-bd/retirement-waypoint) |
| Commit | [`a66b978`](https://github.com/sardarit-bd/retirement-waypoint/tree/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 357 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,962 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 1,200 | The code follows the rule |
| Open | 87 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,672 | The rule does not concern this place or the installed version |
| **Total** | **2,962** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sardarit-bd__retirement-waypoint.csv.gz](sardarit-bd__retirement-waypoint.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-QUERY-017`, 3 places

| | |
|---|---|
| Rule | `TQ-QUERY-017` ([source](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5)) |
| Severity | Warning |
| Library | `@tanstack/react-query` 5.101.4 |
| Review | Confirmed by reading the code |

**Problem.** The keepPreviousData boolean option was removed in v5 in favour of placeholderData.

**Fix.** Import keepPreviousData from @tanstack/react-query and pass it as placeholderData: keepPreviousData.

<details>
<summary>All 3 places</summary>

- [src/features/assessment-participants/hooks/useAssessmentParticipants.js:12](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment-participants/hooks/useAssessmentParticipants.js#L12)
- [src/features/contact-messages/hooks/useContactMessages.js:17](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/contact-messages/hooks/useContactMessages.js#L17)
- [src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js#L16)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 76 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **87** | |

<details>
<summary>All 87 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/features/reviews/components/ReviewCard.jsx:10](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/components/ReviewCard.jsx#L10) | A condition decides whether date-fns#format runs |
| 2 | `NEXT-FETCH-001` | [src/app/(auth)/auth/callback/page.jsx:1](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28auth%29/auth/callback/page.jsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/(auth)/auth/page.jsx:1](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28auth%29/auth/page.jsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/(site)/assessment/page.jsx:1](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28site%29/assessment/page.jsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/(site)/resources/page.jsx:1](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28site%29/resources/page.jsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-IMAGE-001` | [src/components/about/dave-story.jsx:51](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/about/dave-story.jsx#L51) | Cannot verify next/image#default width, height |
| 7 | `NEXT-IMAGE-001` | [src/components/shared/navbar/navbar.jsx:212](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/shared/navbar/navbar.jsx#L212) | Cannot verify next/image#default width, height |
| 8 | `NEXT-LINK-001` | [src/components/dashboard/sidebar/DashboardSidebar.jsx:139](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/dashboard/sidebar/DashboardSidebar.jsx#L139) | Cannot verify next/link#default href, as |
| 9 | `NEXT-LINK-001` | [src/components/shared/footer/footer.jsx:75](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/shared/footer/footer.jsx#L75) | Cannot verify next/link#default href, as |
| 10 | `NEXT-LINK-001` | [src/components/shared/footer/footer.jsx:92](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/shared/footer/footer.jsx#L92) | Cannot verify next/link#default href, as |
| 11 | `NEXT-LINK-001` | [src/components/shared/footer/footer.jsx:131](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/shared/footer/footer.jsx#L131) | Cannot verify next/link#default href, as |
| 12 | `NEXT-LINK-001` | [src/components/shared/navbar/navbar.jsx:225](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/shared/navbar/navbar.jsx#L225) | Cannot verify next/link#default href, as |
| 13 | `NEXT-LINK-001` | [src/components/shared/navbar/navbar.jsx:296](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/shared/navbar/navbar.jsx#L296) | Cannot verify next/link#default href, as |
| 14 | `NEXT-LINK-001` | [src/components/shared/navbar/navbar.jsx:398](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/shared/navbar/navbar.jsx#L398) | Cannot verify next/link#default href, as |
| 15 | `NEXT-LINK-001` | [src/components/shared/navbar/navbar.jsx:422](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/components/shared/navbar/navbar.jsx#L422) | Cannot verify next/link#default href, as |
| 16 | `NEXT-LINK-001` | [src/features/dashboard/components/AdminDashboardContent.jsx:246](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/components/AdminDashboardContent.jsx#L246) | Cannot verify next/link#default href, as |
| 17 | `NEXT-LINK-001` | [src/features/dashboard/components/QuickActionsCard.jsx:62](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/components/QuickActionsCard.jsx#L62) | Cannot verify next/link#default href, as |
| 18 | `NEXT-LINK-001` | [src/features/dashboard/components/StatsGrid.jsx:76](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/components/StatsGrid.jsx#L76) | Cannot verify next/link#default href, as |
| 19 | `NEXT-REWRITE-001` | [next.config.mjs:57](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/next.config.mjs#L57) | Unresolved collection rewrites |
| 20 | `NEXT-REWRITE-001` | [next.config.mjs:61](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/next.config.mjs#L61) | Unresolved collection rewrites |
| 21 | `NEXT-RSC-001` | [src/app/(auth)/auth/callback/page.jsx:1](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28auth%29/auth/callback/page.jsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-RSC-001` | [src/app/(auth)/auth/page.jsx:1](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28auth%29/auth/page.jsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-RSC-001` | [src/app/(site)/assessment/page.jsx:1](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28site%29/assessment/page.jsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-RSC-001` | [src/app/(site)/resources/page.jsx:1](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28site%29/resources/page.jsx#L1) | Unresolved nested view calls |
| 25 | `TQ-QUERY-002` | [src/app/providers.jsx:10](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/providers.jsx#L10) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 26 | `TQ-QUERY-006` | [src/features/about-cms/hooks/useAboutCms.js:12](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/about-cms/hooks/useAboutCms.js#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [src/features/about-cms/hooks/useAboutCms.js:22](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/about-cms/hooks/useAboutCms.js#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [src/features/assessment-participants/hooks/useAssessmentParticipants.js:12](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment-participants/hooks/useAssessmentParticipants.js#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [src/features/assessment-participants/hooks/useAssessmentParticipants.js:28](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment-participants/hooks/useAssessmentParticipants.js#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [src/features/assessment-participants/hooks/useAssessmentParticipants.js:39](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment-participants/hooks/useAssessmentParticipants.js#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [src/features/assessment/admin/hooks/useAssessmentQueries.js:45](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/admin/hooks/useAssessmentQueries.js#L45) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [src/features/assessment/admin/hooks/useAssessmentQueries.js:72](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/admin/hooks/useAssessmentQueries.js#L72) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [src/features/assessment/admin/hooks/useAssessmentQueries.js:84](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/admin/hooks/useAssessmentQueries.js#L84) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [src/features/assessment/admin/hooks/useAssessmentQueries.js:96](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/admin/hooks/useAssessmentQueries.js#L96) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [src/features/assessment/hooks/useAssessmentLanding.js:25](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/hooks/useAssessmentLanding.js#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [src/features/assessment/hooks/useAssessmentLanding.js:40](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/hooks/useAssessmentLanding.js#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [src/features/coaching-cms/hooks/useCoachingCms.js:12](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/coaching-cms/hooks/useCoachingCms.js#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [src/features/coaching-cms/hooks/useCoachingCms.js:22](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/coaching-cms/hooks/useCoachingCms.js#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-006` | [src/features/contact-cms/hooks/useContactCms.js:12](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/contact-cms/hooks/useContactCms.js#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [src/features/contact-cms/hooks/useContactCms.js:22](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/contact-cms/hooks/useContactCms.js#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [src/features/contact-messages/hooks/useContactMessages.js:17](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/contact-messages/hooks/useContactMessages.js#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [src/features/contact-messages/hooks/useContactMessages.js:33](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/contact-messages/hooks/useContactMessages.js#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-006` | [src/features/contact-messages/hooks/useContactMessages.js:45](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/contact-messages/hooks/useContactMessages.js#L45) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [src/features/contact-messages/hooks/useContactMessages.js:57](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/contact-messages/hooks/useContactMessages.js#L57) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [src/features/coupons/hooks/useCoupons.js:17](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/coupons/hooks/useCoupons.js#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [src/features/coupons/hooks/useCoupons.js:26](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/coupons/hooks/useCoupons.js#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [src/features/coupons/hooks/useCoupons.js:36](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/coupons/hooks/useCoupons.js#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-006` | [src/features/dashboard/hooks/useDashboard.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/hooks/useDashboard.js#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [src/features/home-cms/hooks/useHomeCms.js:17](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/home-cms/hooks/useHomeCms.js#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 50 | `TQ-QUERY-006` | [src/features/home-cms/hooks/useHomeCms.js:28](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/home-cms/hooks/useHomeCms.js#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 51 | `TQ-QUERY-006` | [src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 52 | `TQ-QUERY-006` | [src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js:32](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 53 | `TQ-QUERY-006` | [src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js:44](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js#L44) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 54 | `TQ-QUERY-006` | [src/features/purchases/hooks/usePurchase.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/purchases/hooks/usePurchase.js#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 55 | `TQ-QUERY-006` | [src/features/purchases/hooks/usePurchase.js:29](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/purchases/hooks/usePurchase.js#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 56 | `TQ-QUERY-006` | [src/features/reviews/hooks/useReviews.js:14](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/hooks/useReviews.js#L14) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 57 | `TQ-QUERY-006` | [src/features/reviews/hooks/useReviews.js:41](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/hooks/useReviews.js#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 58 | `TQ-QUERY-006` | [src/features/reviews/hooks/useReviews.js:50](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/hooks/useReviews.js#L50) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 59 | `TQ-QUERY-012` | [src/app/(site)/assessment/result/\[submissionId\]/page.jsx:61](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/app/%28site%29/assessment/result/%5BsubmissionId%5D/page.jsx#L61) | Cannot verify @tanstack/react-query#useQuery enabled |
| 60 | `TQ-QUERY-012` | [src/features/assessment-participants/hooks/useAssessmentParticipants.js:39](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment-participants/hooks/useAssessmentParticipants.js#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 61 | `TQ-QUERY-012` | [src/features/assessment-participants/hooks/useAssessmentParticipants.js:51](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment-participants/hooks/useAssessmentParticipants.js#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [src/features/assessment/admin/hooks/useAssessmentQueries.js:45](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/admin/hooks/useAssessmentQueries.js#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-012` | [src/features/assessment/admin/hooks/useAssessmentQueries.js:72](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/admin/hooks/useAssessmentQueries.js#L72) | Cannot verify @tanstack/react-query#useQuery enabled |
| 64 | `TQ-QUERY-012` | [src/features/assessment/admin/hooks/useAssessmentQueries.js:84](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/assessment/admin/hooks/useAssessmentQueries.js#L84) | Cannot verify @tanstack/react-query#useQuery enabled |
| 65 | `TQ-QUERY-012` | [src/features/books/hooks/useAdminBooks.js:94](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/books/hooks/useAdminBooks.js#L94) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-012` | [src/features/contact-messages/hooks/useContactMessages.js:57](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/contact-messages/hooks/useContactMessages.js#L57) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [src/features/coupons/hooks/useCoupons.js:26](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/coupons/hooks/useCoupons.js#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [src/features/coupons/hooks/useCoupons.js:36](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/coupons/hooks/useCoupons.js#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [src/features/dashboard/hooks/useDashboard.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/hooks/useDashboard.js#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [src/features/my-books/hooks/useMyBooks.js:17](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/my-books/hooks/useMyBooks.js#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [src/features/my-books/hooks/useMyBooks.js:60](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/my-books/hooks/useMyBooks.js#L60) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js:44](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/newsletter-subscribers/hooks/useNewsletterSubscribers.js#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [src/features/orders/hooks/useOrderDetails.js:8](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/orders/hooks/useOrderDetails.js#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [src/features/orders/hooks/useOrders.js:25](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/orders/hooks/useOrders.js#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [src/features/purchases/hooks/usePurchase.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/purchases/hooks/usePurchase.js#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [src/features/purchases/hooks/usePurchase.js:29](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/purchases/hooks/usePurchase.js#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [src/features/purchases/hooks/usePurchase.js:42](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/purchases/hooks/usePurchase.js#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-012` | [src/features/reviews/hooks/useReviews.js:14](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/hooks/useReviews.js#L14) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 79 | `TQ-QUERY-012` | [src/features/reviews/hooks/useReviews.js:32](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/hooks/useReviews.js#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 80 | `TQ-QUERY-012` | [src/features/reviews/hooks/useReviews.js:41](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/hooks/useReviews.js#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 81 | `TQ-QUERY-012` | [src/features/reviews/hooks/useReviews.js:50](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/hooks/useReviews.js#L50) | Cannot verify @tanstack/react-query#useQuery enabled |
| 82 | `TQ-QUERY-012` | [src/features/reviews/hooks/useReviews.js:124](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/reviews/hooks/useReviews.js#L124) | Cannot verify @tanstack/react-query#useQuery enabled |
| 83 | `TQ-QUERY-014` | [src/features/dashboard/hooks/useDashboard.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/hooks/useDashboard.js#L16) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 84 | `TQ-QUERY-015` | [src/features/dashboard/hooks/useDashboard.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/hooks/useDashboard.js#L16) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 85 | `TQ-QUERY-016` | [src/features/dashboard/hooks/useDashboard.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/hooks/useDashboard.js#L16) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 86 | `TQ-QUERY-017` | [src/features/dashboard/hooks/useDashboard.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/hooks/useDashboard.js#L16) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 87 | `TQ-QUERY-019` | [src/features/dashboard/hooks/useDashboard.js:16](https://github.com/sardarit-bd/retirement-waypoint/blob/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd/src/features/dashboard/hooks/useDashboard.js#L16) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 349 | 23 | 1,629 |
| `@tanstack/react-query` | 5.101.4 | 3 | 544 | 63 | 0 |
| `react` | 19.2.4 | 0 | 202 | 0 | 0 |
| `axios` | 1.18.1 | 0 | 104 | 0 | 43 |
| `date-fns` | 4.4.0 | 0 | 1 | 1 | 0 |
| `better-auth` | 1.6.25 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `react-hook-form` | 7.83.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **1,200** | **87** | **1,672** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 36 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 21 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 15 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 15 | 0 | 6 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 15 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 21 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 15 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 691 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 50 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 691 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 62 | 0 | 46 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 19 | 4 | 31 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 34 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 26 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 100 | 11 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 54 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 4 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 22 | 4 | 31 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 54 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 52 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 63 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 116 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 117 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 29 | 33 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 38 | 24 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 116 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 3 | 58 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `better-auth`, `react-dom`, `react-hook-form`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@paypal/react-paypal-js`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `chart.js`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `framer-motion`, `gooey-toast`, `lenis`, `lottie-react`, `lucide-react`, `pdfjs-dist`, `radix-ui`, `react-chartjs-2`, `react-fast-marquee`, `react-hot-toast`, `react-icons`, `recharts`, `shadcn`, `tailwind-merge`, `tw-animate-css`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sardarit-bd/retirement-waypoint.git
cd retirement-waypoint
git checkout a66b978a7aa27ff35a74a932b9e4edb7c038f6cd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
