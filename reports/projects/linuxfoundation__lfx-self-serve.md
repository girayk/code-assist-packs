# linuxfoundation/lfx-self-serve

The scan reported 9 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [linuxfoundation/lfx-self-serve](https://github.com/linuxfoundation/lfx-self-serve) |
| Commit | [`b08656e`](https://github.com/linuxfoundation/lfx-self-serve/tree/b08656eee608f9bafbf76f419b76f46c9a9e1dc8) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 6,089 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13,547 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 9 | Code Assist found that the code breaks the rule |
| Passed | 2,799 | The code follows the rule |
| Open | 117 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10,622 | The rule does not concern this place or the installed version |
| **Total** | **13,547** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [linuxfoundation__lfx-self-serve.csv.gz](linuxfoundation__lfx-self-serve.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 9 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Not reviewed |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 9 places</summary>

- [apps/lfx-one/src/app/modules/crowdfunding/my-donations/my-donations.component.ts:37](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/crowdfunding/my-donations/my-donations.component.ts#L37)
- [apps/lfx-one/src/app/modules/crowdfunding/my-initiatives/my-initiatives.component.ts:28](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/crowdfunding/my-initiatives/my-initiatives.component.ts#L28)
- [apps/lfx-one/src/app/modules/crowdfunding/org-crowdfunding/org-crowdfunding.component.ts:17](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/crowdfunding/org-crowdfunding/org-crowdfunding.component.ts#L17)
- [apps/lfx-one/src/app/modules/crowdfunding/org-donations/org-donations.component.ts:20](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/crowdfunding/org-donations/org-donations.component.ts#L20)
- [apps/lfx-one/src/app/modules/crowdfunding/recurring-donation-detail/recurring-donation-detail.component.ts:8](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/crowdfunding/recurring-donation-detail/recurring-donation-detail.component.ts#L8)
- [apps/lfx-one/src/app/modules/dashboards/org/org-membership-detail/components/board-committee-card.component.ts:24](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/org/org-membership-detail/components/board-committee-card.component.ts#L24)
- [apps/lfx-one/src/app/modules/docs/pages/docs-article/docs-article.component.ts:12](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/docs/pages/docs-article/docs-article.component.ts#L12)
- [apps/lfx-one/src/app/modules/events/my-events-dashboard/components/events-table/events-table.component.ts:15](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/events/my-events-dashboard/components/events-table/events-table.component.ts#L15)
- [apps/lfx-one/src/app/modules/mentorship/admin/admin.component.ts:29](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mentorship/admin/admin.component.ts#L29)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 117 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **117** | |

<details>
<summary>All 117 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:43](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L43) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 2 | `AWS-S3-004` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:63](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L63) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 3 | `AWS-S3-004` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:75](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L75) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 4 | `AWS-S3-004` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:85](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L85) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:100](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L100) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:123](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L123) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 7 | `AWS-S3-004` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:133](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L133) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 8 | `AWS-S3-004` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:153](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L153) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 9 | `AWS-S3-005` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:85](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L85) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 10 | `AWS-S3-005` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:100](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L100) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 11 | `AWS-S3-005` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:123](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L123) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 12 | `AWS-S3-005` | [apps/lfx-one/src/server/services/object-store-s3.backend.ts:133](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/server/services/object-store-s3.backend.ts#L133) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 13 | `DATEFNS-009` | [packages/shared/src/utils/vote.utils.ts:1089](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/packages/shared/src/utils/vote.utils.ts#L1089) | Unresolved argument of date-fns#parseISO |
| 14 | `DATEFNS-010` | [packages/shared/src/utils/vote.utils.ts:430](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/packages/shared/src/utils/vote.utils.ts#L430) | Unresolved argument of date-fns#addDays |
| 15 | `DATEFNS-010` | [packages/shared/src/utils/vote.utils.ts:433](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/packages/shared/src/utils/vote.utils.ts#L433) | Unresolved argument of date-fns#addDays |
| 16 | `RXJS-006` | [apps/lfx-one/src/app/modules/dashboards/campaigns/campaigns.component.ts:9716](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/campaigns/campaigns.component.ts#L9716) | Unresolved argument of rxjs#firstValueFrom |
| 17 | `RXJS-006` | [apps/lfx-one/src/app/modules/dashboards/org/org-projects/org-projects.component.ts:643](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/org/org-projects/org-projects.component.ts#L643) | Unresolved argument of rxjs#firstValueFrom |
| 18 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/dashboard-access.guard.spec.ts:24](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/dashboard-access.guard.spec.ts#L24) | Unresolved argument of rxjs#firstValueFrom |
| 19 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/formation-enabled.guard.ts:36](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/formation-enabled.guard.ts#L36) | Unresolved argument of rxjs#firstValueFrom |
| 20 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/formations-pipeline-access.guard.spec.ts:20](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/formations-pipeline-access.guard.spec.ts#L20) | Unresolved argument of rxjs#firstValueFrom |
| 21 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/formations-queue-auditor.guard.spec.ts:21](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/formations-queue-auditor.guard.spec.ts#L21) | Unresolved argument of rxjs#firstValueFrom |
| 22 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/marketing-impact-access.guard.spec.ts:36](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/marketing-impact-access.guard.spec.ts#L36) | Unresolved argument of rxjs#firstValueFrom |
| 23 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/newsletter-access.guard.spec.ts:60](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/newsletter-access.guard.spec.ts#L60) | Unresolved argument of rxjs#firstValueFrom |
| 24 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/org-audit-log-access.guard.ts:33](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/org-audit-log-access.guard.ts#L33) | Unresolved argument of rxjs#firstValueFrom |
| 25 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/org-cla-only-page.guard.spec.ts:36](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/org-cla-only-page.guard.spec.ts#L36) | Unresolved argument of rxjs#firstValueFrom |
| 26 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/org-cla-only-page.guard.ts:73](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/org-cla-only-page.guard.ts#L73) | Unresolved argument of rxjs#firstValueFrom |
| 27 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/org-lens-full-view-only.guard.ts:67](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/org-lens-full-view-only.guard.ts#L67) | Unresolved argument of rxjs#firstValueFrom |
| 28 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/project-query-param.guard.spec.ts:71](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/project-query-param.guard.spec.ts#L71) | Unresolved argument of rxjs#firstValueFrom |
| 29 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/social-listening-access.guard.spec.ts:31](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/social-listening-access.guard.spec.ts#L31) | Unresolved argument of rxjs#firstValueFrom |
| 30 | `RXJS-006` | [apps/lfx-one/src/app/shared/guards/writer.guard.spec.ts:102](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/guards/writer.guard.spec.ts#L102) | Unresolved argument of rxjs#firstValueFrom |
| 31 | `RXJS-008` | [apps/lfx-one/src/app/modules/committees/components/mailing-list-sync-preview-dialog/mailing-list-sync-preview-dialog.component.ts:315](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/committees/components/mailing-list-sync-preview-dialog/mailing-list-sync-preview-dialog.component.ts#L315) | Unresolved argument of rxjs#throwError |
| 32 | `RXJS-008` | [apps/lfx-one/src/app/modules/committees/components/mailing-list-sync-preview-dialog/mailing-list-sync-preview-dialog.component.ts:426](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/committees/components/mailing-list-sync-preview-dialog/mailing-list-sync-preview-dialog.component.ts#L426) | Unresolved argument of rxjs#throwError |
| 33 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/campaigns/components/creative-slot-grid/creative-slot-grid.component.spec.ts:75](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/campaigns/components/creative-slot-grid/creative-slot-grid.component.spec.ts#L75) | Unresolved argument of rxjs#throwError |
| 34 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/campaigns/components/microsoft-keywords-table/microsoft-keywords-table.component.spec.ts:53](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/campaigns/components/microsoft-keywords-table/microsoft-keywords-table.component.spec.ts#L53) | Unresolved argument of rxjs#throwError |
| 35 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/campaigns/components/monitoring-tab/monitoring-tab.component.spec.ts:1044](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/campaigns/components/monitoring-tab/monitoring-tab.component.spec.ts#L1044) | Unresolved argument of rxjs#throwError |
| 36 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/campaigns/components/monitoring-tab/monitoring-tab.component.spec.ts:3220](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/campaigns/components/monitoring-tab/monitoring-tab.component.spec.ts#L3220) | Unresolved argument of rxjs#throwError |
| 37 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/components/formation-invite-dialog/formation-invite-dialog.component.ts:161](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/components/formation-invite-dialog/formation-invite-dialog.component.ts#L161) | Unresolved argument of rxjs#throwError |
| 38 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/components/formation-status-block/formation-status-block.component.ts:59](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/components/formation-status-block/formation-status-block.component.ts#L59) | Unresolved argument of rxjs#throwError |
| 39 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-attendance-trend/engagement-attendance-trend.component.spec.ts:52](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-attendance-trend/engagement-attendance-trend.component.spec.ts#L52) | Unresolved argument of rxjs#throwError |
| 40 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-newsletter-performance/engagement-newsletter-performance.component.spec.ts:69](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-newsletter-performance/engagement-newsletter-performance.component.spec.ts#L69) | Unresolved argument of rxjs#throwError |
| 41 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-newsletter-recipients/engagement-newsletter-recipients.component.spec.ts:64](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-newsletter-recipients/engagement-newsletter-recipients.component.spec.ts#L64) | Unresolved argument of rxjs#throwError |
| 42 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-non-member-participation/engagement-non-member-participation.component.spec.ts:60](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-non-member-participation/engagement-non-member-participation.component.spec.ts#L60) | Unresolved argument of rxjs#throwError |
| 43 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-org-participation/engagement-org-participation.component.spec.ts:56](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-org-participation/engagement-org-participation.component.spec.ts#L56) | Unresolved argument of rxjs#throwError |
| 44 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-representatives/engagement-representatives.component.spec.ts:66](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-engagement/components/engagement-representatives/engagement-representatives.component.spec.ts#L66) | Unresolved argument of rxjs#throwError |
| 45 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-geography/events-geography.component.spec.ts:60](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-geography/events-geography.component.spec.ts#L60) | Unresolved argument of rxjs#throwError |
| 46 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-past-events/events-past-events.component.spec.ts:64](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-past-events/events-past-events.component.spec.ts#L64) | Unresolved argument of rxjs#throwError |
| 47 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-registration-forecast/events-registration-forecast.component.spec.ts:75](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-registration-forecast/events-registration-forecast.component.spec.ts#L75) | Unresolved argument of rxjs#throwError |
| 48 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-registration-forecast/events-registration-forecast.component.spec.ts:76](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-registration-forecast/events-registration-forecast.component.spec.ts#L76) | Unresolved argument of rxjs#throwError |
| 49 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-registrations-growth/events-registrations-growth.component.spec.ts:57](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-registrations-growth/events-registrations-growth.component.spec.ts#L57) | Unresolved argument of rxjs#throwError |
| 50 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-revenue/events-revenue.component.spec.ts:86](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-revenue/events-revenue.component.spec.ts#L86) | Unresolved argument of rxjs#throwError |
| 51 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-speakers/events-speakers.component.spec.ts:87](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-speakers/events-speakers.component.spec.ts#L87) | Unresolved argument of rxjs#throwError |
| 52 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-sponsorship/events-sponsorship.component.spec.ts:52](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/components/events-sponsorship/events-sponsorship.component.spec.ts#L52) | Unresolved argument of rxjs#throwError |
| 53 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-events/health-metrics-events.component.spec.ts:193](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-events/health-metrics-events.component.spec.ts#L193) | Unresolved argument of rxjs#throwError |
| 54 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-members/components/members-breakdown/members-breakdown.component.spec.ts:47](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-members/components/members-breakdown/members-breakdown.component.spec.ts#L47) | Unresolved argument of rxjs#throwError |
| 55 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-members/components/members-growth/members-growth.component.spec.ts:37](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-members/components/members-growth/members-growth.component.spec.ts#L37) | Unresolved argument of rxjs#throwError |
| 56 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-non-members/components/non-members-conversion/non-members-conversion.component.spec.ts:41](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-non-members/components/non-members-conversion/non-members-conversion.component.spec.ts#L41) | Unresolved argument of rxjs#throwError |
| 57 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-overview/components/overview-event-snapshot/overview-event-snapshot.component.spec.ts:47](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-overview/components/overview-event-snapshot/overview-event-snapshot.component.spec.ts#L47) | Unresolved argument of rxjs#throwError |
| 58 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-overview/components/overview-orgs-card/overview-orgs-card.component.spec.ts:43](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-overview/components/overview-orgs-card/overview-orgs-card.component.spec.ts#L43) | Unresolved argument of rxjs#throwError |
| 59 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/health-metrics-training/components/training-enroll/training-enroll.component.spec.ts:56](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/health-metrics-training/components/training-enroll/training-enroll.component.spec.ts#L56) | Unresolved argument of rxjs#throwError |
| 60 | `RXJS-008` | [apps/lfx-one/src/app/modules/dashboards/org/org-profile/org-profile.component.spec.ts:174](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/dashboards/org/org-profile/org-profile.component.spec.ts#L174) | Unresolved argument of rxjs#throwError |
| 61 | `RXJS-008` | [apps/lfx-one/src/app/modules/events/foundation-event-workspace/event-workspace-page.component.spec.ts:101](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/events/foundation-event-workspace/event-workspace-page.component.spec.ts#L101) | Unresolved argument of rxjs#throwError |
| 62 | `RXJS-008` | [apps/lfx-one/src/app/modules/events/my-events-dashboard/components/recommended-events-card/recommended-events-card.component.spec.ts:35](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/events/my-events-dashboard/components/recommended-events-card/recommended-events-card.component.spec.ts#L35) | Unresolved argument of rxjs#throwError |
| 63 | `RXJS-008` | [apps/lfx-one/src/app/modules/meetings/meetings-redesign/components/meeting-details-drawer/guests/meeting-details-guests.component.ts:614](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/meetings/meetings-redesign/components/meeting-details-drawer/guests/meeting-details-guests.component.ts#L614) | Unresolved argument of rxjs#throwError |
| 64 | `RXJS-008` | [apps/lfx-one/src/app/modules/meetings/services/meeting-page-data.service.spec.ts:40](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/meetings/services/meeting-page-data.service.spec.ts#L40) | Unresolved argument of rxjs#throwError |
| 65 | `RXJS-008` | [apps/lfx-one/src/app/modules/mentorship/mentee/mentee-apply/mentee-apply.component.ts:263](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mentorship/mentee/mentee-apply/mentee-apply.component.ts#L263) | Unresolved argument of rxjs#throwError |
| 66 | `RXJS-008` | [apps/lfx-one/src/app/modules/mentorship/services/mentorship-task-create.service.ts:79](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mentorship/services/mentorship-task-create.service.ts#L79) | Unresolved argument of rxjs#throwError |
| 67 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/components/aeo-geo-run/aeo-geo-run.component.ts:235](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/components/aeo-geo-run/aeo-geo-run.component.ts#L235) | Unresolved argument of rxjs#throwError |
| 68 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/components/mktg-family-export-actions/mktg-family-export-actions.component.ts:402](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/components/mktg-family-export-actions/mktg-family-export-actions.component.ts#L402) | Unresolved argument of rxjs#throwError |
| 69 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/components/mktg-run-progress/mktg-run-progress.component.ts:420](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/components/mktg-run-progress/mktg-run-progress.component.ts#L420) | Unresolved argument of rxjs#throwError |
| 70 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/components/mktg-run-progress/mktg-run-progress.component.ts:475](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/components/mktg-run-progress/mktg-run-progress.component.ts#L475) | Unresolved argument of rxjs#throwError |
| 71 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/components/mktg-run-progress/mktg-run-progress.component.ts:565](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/components/mktg-run-progress/mktg-run-progress.component.ts#L565) | Unresolved argument of rxjs#throwError |
| 72 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-agent-run/mktg-agent-run.component.new-run-sources.spec.ts:778](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-agent-run/mktg-agent-run.component.new-run-sources.spec.ts#L778) | Unresolved argument of rxjs#throwError |
| 73 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.revisions-and-approval.spec.ts:90](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.revisions-and-approval.spec.ts#L90) | Unresolved argument of rxjs#throwError |
| 74 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.ts:923](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.ts#L923) | Unresolved argument of rxjs#throwError |
| 75 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.ts:990](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.ts#L990) | Unresolved argument of rxjs#throwError |
| 76 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.ts:1046](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.ts#L1046) | Unresolved argument of rxjs#throwError |
| 77 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.ts:2098](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-document-view/mktg-document-view.component.ts#L2098) | Unresolved argument of rxjs#throwError |
| 78 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-documents/mktg-documents.component.ts:334](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-documents/mktg-documents.component.ts#L334) | Unresolved argument of rxjs#throwError |
| 79 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-documents/mktg-documents.component.ts:504](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-documents/mktg-documents.component.ts#L504) | Unresolved argument of rxjs#throwError |
| 80 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-documents/mktg-documents.component.ts:527](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-documents/mktg-documents.component.ts#L527) | Unresolved argument of rxjs#throwError |
| 81 | `RXJS-008` | [apps/lfx-one/src/app/modules/mktg-os-agents/mktg-slides-export/mktg-slides-export.component.ts:315](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/mktg-os-agents/mktg-slides-export/mktg-slides-export.component.ts#L315) | Unresolved argument of rxjs#throwError |
| 82 | `RXJS-008` | [apps/lfx-one/src/app/modules/profile/components/profile-visibility-drawer/profile-visibility-drawer.component.spec.ts:35](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/profile/components/profile-visibility-drawer/profile-visibility-drawer.component.spec.ts#L35) | Unresolved argument of rxjs#throwError |
| 83 | `RXJS-008` | [apps/lfx-one/src/app/modules/votes/vote-detail/vote-detail.component.ts:603](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/modules/votes/vote-detail/vote-detail.component.ts#L603) | Unresolved argument of rxjs#throwError |
| 84 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/campaign.service.ts:2114](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/campaign.service.ts#L2114) | Unresolved argument of rxjs#throwError |
| 85 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/committee.service.ts:411](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/committee.service.ts#L411) | Unresolved argument of rxjs#throwError |
| 86 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/meeting-self-invite.service.ts:104](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/meeting-self-invite.service.ts#L104) | Unresolved argument of rxjs#throwError |
| 87 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/meeting.service.ts:1572](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/meeting.service.ts#L1572) | Unresolved argument of rxjs#throwError |
| 88 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/meeting.service.ts:1575](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/meeting.service.ts#L1575) | Unresolved argument of rxjs#throwError |
| 89 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts:137](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts#L137) | Unresolved argument of rxjs#throwError |
| 90 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts:141](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts#L141) | Unresolved argument of rxjs#throwError |
| 91 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts:1301](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts#L1301) | Unresolved argument of rxjs#throwError |
| 92 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts:1622](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts#L1622) | Unresolved argument of rxjs#throwError |
| 93 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts:1720](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.spec.ts#L1720) | Unresolved argument of rxjs#throwError |
| 94 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts:265](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts#L265) | Unresolved argument of rxjs#throwError |
| 95 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts:302](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts#L302) | Unresolved argument of rxjs#throwError |
| 96 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts:704](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts#L704) | Unresolved argument of rxjs#throwError |
| 97 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts:794](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts#L794) | Unresolved argument of rxjs#throwError |
| 98 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts:811](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-agent-run.service.ts#L811) | Unresolved argument of rxjs#throwError |
| 99 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-dependency.service.spec.ts:223](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-dependency.service.spec.ts#L223) | Unresolved argument of rxjs#throwError |
| 100 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-dependency.service.spec.ts:240](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-dependency.service.spec.ts#L240) | Unresolved argument of rxjs#throwError |
| 101 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-document-comments.service.ts:159](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-document-comments.service.ts#L159) | Unresolved argument of rxjs#throwError |
| 102 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-document-redraft-client.service.ts:237](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-document-redraft-client.service.ts#L237) | Unresolved argument of rxjs#throwError |
| 103 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-document-redraft-client.service.ts:270](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-document-redraft-client.service.ts#L270) | Unresolved argument of rxjs#throwError |
| 104 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-document-store.service.ts:60](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-document-store.service.ts#L60) | Unresolved argument of rxjs#throwError |
| 105 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-document-store.service.ts:161](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-document-store.service.ts#L161) | Unresolved argument of rxjs#throwError |
| 106 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-family-export.service.ts:121](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-family-export.service.ts#L121) | Unresolved argument of rxjs#throwError |
| 107 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-kit.service.ts:132](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-kit.service.ts#L132) | Unresolved argument of rxjs#throwError |
| 108 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-pending-document.service.ts:243](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-pending-document.service.ts#L243) | Unresolved argument of rxjs#throwError |
| 109 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/mktg-rebuild.service.ts:67](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/mktg-rebuild.service.ts#L67) | Unresolved argument of rxjs#throwError |
| 110 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/org-lens-project-detail.service.ts:149](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/org-lens-project-detail.service.ts#L149) | Unresolved argument of rxjs#throwError |
| 111 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/org-lens-project-detail.service.ts:173](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/org-lens-project-detail.service.ts#L173) | Unresolved argument of rxjs#throwError |
| 112 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/survey.service.ts:152](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/survey.service.ts#L152) | Unresolved argument of rxjs#throwError |
| 113 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/user.service.ts:877](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/user.service.ts#L877) | Unresolved argument of rxjs#throwError |
| 114 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/vote.service.ts:330](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/vote.service.ts#L330) | Unresolved argument of rxjs#throwError |
| 115 | `RXJS-008` | [apps/lfx-one/src/app/shared/services/vote.service.ts:879](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/services/vote.service.ts#L879) | Unresolved argument of rxjs#throwError |
| 116 | `RXJS-008` | [apps/lfx-one/src/app/shared/utils/http-error.utils.ts:393](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/utils/http-error.utils.ts#L393) | Unresolved argument of rxjs#throwError |
| 117 | `RXJS-008` | [apps/lfx-one/src/app/shared/utils/visibility-poll.util.ts:103](https://github.com/linuxfoundation/lfx-self-serve/blob/b08656eee608f9bafbf76f419b76f46c9a9e1dc8/apps/lfx-one/src/app/shared/utils/visibility-poll.util.ts#L103) | Unresolved argument of rxjs#throwError |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.12 | 0 | 0 | 0 | 9,272 |
| `rxjs` | 7.8.2 | 9 | 2,516 | 102 | 0 |
| `express` | 4.22.3 | 0 | 0 | 0 | 1,333 |
| `zod` | 4.6.6 | 0 | 278 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1098.0 | 0 | 1 | 12 | 9 |
| `date-fns` | 4.1.0 | 0 | 3 | 3 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 6 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 2 |
| `stripe` | 23.3.0 | 0 | 1 | 0 | 0 |
| `jose` | 2.0.7 | 0 | 0 | 0 | 0 |
| `playwright` | 1.58.0 | 0 | 0 | 0 | 0 |
| **Total** | | **9** | **2,799** | **117** | **10,622** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 8 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 4 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 8 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 3 | 2 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 240 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 10 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 0 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 40 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-020`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L753-L755) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 1,031 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 26 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 98 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 473 | 15 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1,919 | 87 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 9 | 0 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`TAILWIND-003`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2,386 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3,586 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 424 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2,192 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 684 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 62 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 16 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 40 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 154 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `ioredis` 5.11.1 (rules cover 6.x), `jose` 2.0.7 (rules cover 6.x), `tailwindcss` 3.4.17 (rules cover 4.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `playwright` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `rxjs`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 118 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular-eslint/builder`, `@angular/animations`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/platform-server`, `@angular/router`, `@angular/ssr`, `@axe-core/playwright`, `@commitlint/cli`, `@commitlint/config-angular`, `@compodoc/compodoc`, `@datadog/browser-rum`, `@eslint/js`, `@fullcalendar/angular`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/timegrid`, `@launchdarkly/node-server-sdk`, `@linuxfoundation/lfx-ui-core`, `@openfeature/core`, `@openfeature/launchdarkly-client-provider`, `@openfeature/web-sdk`, `@opentelemetry/api`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/sdk-node`, `@opentelemetry/semantic-conventions`, `@playwright/test`, `@primeuix/themes`, `@resvg/resvg-js`, `@storybook/addon-docs`, `@storybook/angular`, `@stripe/stripe-js`, `@tailwindcss/container-queries`, `@tailwindcss/typography`, `@tiptap/core`, `@tiptap/extensions`, `@tiptap/pm`, `@tiptap/starter-kit`, `@types/compression`, `@types/express`, `@types/jsdom`, `@types/node`, `@types/node-forge`, `@types/pdfkit`, `@types/sanitize-html`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/type-utils`, `@typescript-eslint/types`, `@typescript-eslint/utils`, `ajv`, `ajv-formats`, `angular-eslint`, `autoprefixer`, `chart.js`, `chartjs-chart-sankey`, `compression`, `date-fns-tz`, `docx`, `entities`, `esbuild`, `eslint`, `exceljs`, `express-openid-connect`, `express-rate-limit`, `form-data`, `gaxios`, `google-ads-api`, `gray-matter`, `html-to-image`, `htmlparser2`, `husky`, `jiti`, `jsdom`, `jszip`, `launchdarkly-js-client-sdk`, `lint-staged`, `mammoth`, `marked`, `minisearch`, `nats`, `ngx-cookie-service-ssr`, `node-forge`, `passkit-generator`, `pdfkit`, `pino-http`, `pino-pretty`, `pm2`, `postcss`, `prettier`, `prettier-plugin-organize-imports`, `prettier-plugin-tailwindcss`, `primeng`, `quill`, `sanitize-html`, `snowflake-sdk`, `storybook`, `tailwindcss-primeui`, `tldts`, `tslib`, `turbo`, `typescript`, `typescript-eslint`, `unpdf`, `uqr`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/linuxfoundation/lfx-self-serve.git
cd lfx-self-serve
git checkout b08656eee608f9bafbf76f419b76f46c9a9e1dc8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
