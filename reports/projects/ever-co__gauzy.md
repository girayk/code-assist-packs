# ever-co/gauzy

The scan reported 559 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [ever-co/gauzy](https://github.com/ever-co/gauzy), "Ever Gauzy - Business Management Platform (ERP/CRM/HRM/ATS/PM)" |
| Commit | [`39eb3b9`](https://github.com/ever-co/gauzy/tree/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 11,334 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,897 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 559 | Code Assist found that the code breaks the rule |
| Passed | 5,381 | The code follows the rule |
| Open | 1,555 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 402 | The rule does not concern this place or the installed version |
| **Total** | **7,897** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ever-co__gauzy.csv.gz](ever-co__gauzy.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 558 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 557, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The first 50 of 558 places</summary>

- [apps/gauzy/src/app/pages/accounting-templates/accounting-templates.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/accounting-templates/accounting-templates.component.ts#L4)
- [apps/gauzy/src/app/pages/approval-policy/approval-policy.component.ts:3](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/approval-policy/approval-policy.component.ts#L3)
- [apps/gauzy/src/app/pages/approvals/approvals.component.ts:6](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/approvals/approvals.component.ts#L6)
- [apps/gauzy/src/app/pages/candidates/candidate-statistic/candidate-statistic-charts/average-criterions-rating-chart/average-criterions-rating-chart.component.ts:3](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/candidate-statistic/candidate-statistic-charts/average-criterions-rating-chart/average-criterions-rating-chart.component.ts#L3)
- [apps/gauzy/src/app/pages/candidates/candidate-statistic/candidate-statistic-charts/interview-rating-chart/interview-rating-chart.component.ts:6](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/candidate-statistic/candidate-statistic-charts/interview-rating-chart/interview-rating-chart.component.ts#L6)
- [apps/gauzy/src/app/pages/candidates/candidate-statistic/candidate-statistic.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/candidate-statistic/candidate-statistic.component.ts#L4)
- [apps/gauzy/src/app/pages/candidates/candidates.component.ts:15](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/candidates.component.ts#L15)
- [apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-documents/edit-candidate-documents.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-documents/edit-candidate-documents.component.ts#L4)
- [apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-employment/edit-candidate-employment.component.ts:12](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-employment/edit-candidate-employment.component.ts#L12)
- [apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-experience/edit-candidate-education/edit-candidate-education.component.ts:9](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-experience/edit-candidate-education/edit-candidate-education.component.ts#L9)
- [apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-experience/edit-candidate-experience/edit-candidate-experience-form.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-experience/edit-candidate-experience/edit-candidate-experience-form.component.ts#L4)
- [apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-experience/edit-candidate-skills/edit-candidate-skills.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-experience/edit-candidate-skills/edit-candidate-skills.component.ts#L5)
- [apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-interview/edit-candidate-interview.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-interview/edit-candidate-interview.component.ts#L4)
- [apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-main/edit-candidate-main.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate-profile/edit-candidate-main/edit-candidate-main.component.ts#L5)
- [apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate.component.ts:9](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/edit-candidate/edit-candidate.component.ts#L9)
- [apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/interview-calendar/interview-calendar.component.ts:11](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/interview-calendar/interview-calendar.component.ts#L11)
- [apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/interview-criterions/candidate-personal-qualities/candidate-personal-qualities.component.ts:7](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/interview-criterions/candidate-personal-qualities/candidate-personal-qualities.component.ts#L7)
- [apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/interview-criterions/candidate-technologies/candidate-technologies.component.ts:7](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/interview-criterions/candidate-technologies/candidate-technologies.component.ts#L7)
- [apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/interview-panel/interview-panel.component.ts:14](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/interview-panel/interview-panel.component.ts#L14)
- [apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/manage-candidate-interviews.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/candidates/manage-candidate-interviews/manage-candidate-interviews.component.ts#L4)
- [apps/gauzy/src/app/pages/contacts/contact-mutation/contact-mutation.component.ts:16](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/contacts/contact-mutation/contact-mutation.component.ts#L16)
- [apps/gauzy/src/app/pages/contacts/contact-view/contact-view.component.ts:16](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/contacts/contact-view/contact-view.component.ts#L16)
- [apps/gauzy/src/app/pages/contacts/contacts.component.ts:20](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/contacts/contacts.component.ts#L20)
- [apps/gauzy/src/app/pages/dashboard/accounting/accounting.component.ts:6](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/accounting/accounting.component.ts#L6)
- [apps/gauzy/src/app/pages/dashboard/custom-dashboard/custom-dashboard.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/custom-dashboard/custom-dashboard.component.ts#L5)
- [apps/gauzy/src/app/pages/dashboard/custom-dashboard/widget-palette.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/custom-dashboard/widget-palette.component.ts#L5)
- [apps/gauzy/src/app/pages/dashboard/dashboard-quick-look/dashboard-quick-look.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/dashboard-quick-look/dashboard-quick-look.component.ts#L4)
- [apps/gauzy/src/app/pages/dashboard/dashboard.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/dashboard.component.ts#L4)
- [apps/gauzy/src/app/pages/dashboard/employee-charts/employee-doughnut-chart/employee-doughnut-chart.component.ts:3](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/employee-charts/employee-doughnut-chart/employee-doughnut-chart.component.ts#L3)
- [apps/gauzy/src/app/pages/dashboard/employee-charts/employee-horizontal-bar-chart/employee-horizontal-bar-chart.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/employee-charts/employee-horizontal-bar-chart/employee-horizontal-bar-chart.component.ts#L5)
- [apps/gauzy/src/app/pages/dashboard/employee-charts/employee-stacked-bar-chart/employee-stacked-bar-chart.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/employee-charts/employee-stacked-bar-chart/employee-stacked-bar-chart.component.ts#L5)
- [apps/gauzy/src/app/pages/dashboard/human-resources/human-resources.component.ts:17](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/human-resources/human-resources.component.ts#L17)
- [apps/gauzy/src/app/pages/dashboard/project-management/project-management-details/project-management-details.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/project-management/project-management-details/project-management-details.component.ts#L5)
- [apps/gauzy/src/app/pages/dashboard/project-management/project-management.component.ts:3](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/dashboard/project-management/project-management.component.ts#L3)
- [apps/gauzy/src/app/pages/departments/departments-mutation/departments-mutation.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/departments/departments-mutation/departments-mutation.component.ts#L5)
- [apps/gauzy/src/app/pages/departments/departments.component.ts:6](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/departments/departments.component.ts#L6)
- [apps/gauzy/src/app/pages/documents/documents.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/documents/documents.component.ts#L5)
- [apps/gauzy/src/app/pages/email-templates/email-templates.component.ts:15](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/email-templates/email-templates.component.ts#L15)
- [apps/gauzy/src/app/pages/employee-levels/employee-level.component.ts:6](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employee-levels/employee-level.component.ts#L6)
- [apps/gauzy/src/app/pages/employees/activity/app-url-activity/app-url-activity.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/activity/app-url-activity/app-url-activity.component.ts#L5)
- [apps/gauzy/src/app/pages/employees/activity/screenshot/screenshot/screenshot.component.ts:10](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/activity/screenshot/screenshot/screenshot.component.ts#L10)
- [apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-contact/edit-employee-contact.component.ts:6](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-contact/edit-employee-contact.component.ts#L6)
- [apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-documents/edit-employee-documents.component.ts:2](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-documents/edit-employee-documents.component.ts#L2)
- [apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-employment/edit-employee-employment.component.ts:16](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-employment/edit-employee-employment.component.ts#L16)
- [apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-hiring/edit-employee-hiring.component.ts:3](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-hiring/edit-employee-hiring.component.ts#L3)
- [apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-main/edit-employee-main.component.ts:16](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-main/edit-employee-main.component.ts#L16)
- [apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-networks/edit-employee-networks.component.ts:4](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-networks/edit-employee-networks.component.ts#L4)
- [apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-projects/edit-employee-projects.component.ts:6](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/edit-employee/edit-employee-profile/edit-employee-projects/edit-employee-projects.component.ts#L6)
- [apps/gauzy/src/app/pages/employees/edit-employee/edit-employee.component.ts:5](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/edit-employee/edit-employee.component.ts#L5)
- [apps/gauzy/src/app/pages/employees/event-types/event-type-mutation/event-type-mutation.component.ts:6](https://github.com/ever-co/gauzy/blob/39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08/apps/gauzy/src/app/pages/employees/event-types/event-type-mutation/event-type-mutation.component.ts#L6)

The list of checks contains all of them.

</details>

### 2. Warning: `TYPEORM-011`, 1 place

| | |
|---|---|
| Rule | `TYPEORM-011` ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535)) |
| Severity | Warning |
| Library | `typeorm` 1.1.2 |
| Review | Confirmed by reading the code |

**Problem.** DataSource.query() forwards the SQL text to the driver verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Use parameters: dataSource.query('SELECT * FROM users WHERE id = $1', [id]), or express the query with the query builder.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1,437 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 110 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 4 | Another function builds it. |
| A configuration value cannot be read | 4 | For example, a function builds the configuration. |
| **Total** | **1,555** | |

To see all 1,555 open checks, filter [ever-co__gauzy.csv.gz](ever-co__gauzy.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 558 | 1,744 | 108 | 0 |
| `zod` | 4.6.7 | 0 | 2,355 | 7 | 0 |
| `typeorm` | 1.1.2 | 1 | 206 | 1,361 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 438 | 27 | 296 |
| `react` | 19.3.0 | 0 | 359 | 5 | 0 |
| `@nestjs/graphql` | 14.0.3 | 0 | 103 | 0 | 0 |
| `@mikro-orm/core` | 6.6.17 | 0 | 0 | 0 | 83 |
| `@nestjs/swagger` | 12.0.2 | 0 | 46 | 0 | 0 |
| `@nestjs/core` | 12.1.3 | 0 | 15 | 20 | 0 |
| `express` | 5.3.0 | 0 | 31 | 0 | 2 |
| `@nestjs/config` | 12.0.1 | 0 | 19 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 16 |
| `bullmq` | 6.3.13 | 0 | 12 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 6 | 4 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 9 | 0 |
| `@sentry/node` | 11.4.0 | 0 | 6 | 1 | 0 |
| `react-dom` | 19.3.0 | 0 | 4 | 3 | 0 |
| `redis` | 6.3.0 | 0 | 2 | 5 | 0 |
| `axios` | 1.20.0 | 0 | 4 | 1 | 1 |
| `ioredis` | 6.0.0 | 0 | 6 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 2 | 3 | 0 |
| `@nestjs/testing` | 12.1.3 | 0 | 5 | 0 | 0 |
| `ai` | 7.0.138 | 0 | 4 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 4 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 1 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 3 |
| `mysql2` | 3.24.5 | 0 | 3 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 2 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 2 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `jsonwebtoken` | 9.0.3 | 0 | 1 | 0 | 0 |
| `@mikro-orm/nestjs` | 6.1.2 | 0 | 0 | 0 | 0 |
| `@mikro-orm/postgresql` | 6.6.17 | 0 | 0 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `jose` | 6.2.12 | 0 | 0 | 0 | 0 |
| **Total** | | **559** | **5,381** | **1,555** | **402** |

<details>
<summary>Results by rule (123 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 4 | 0 | 0 |
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 1 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 12 | 0 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 2 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 6 | 3 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 23 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 4 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 3 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 2 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 6 | 0 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`MIKRO-001`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) | 0 | 0 | 0 | 6 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 0 | 0 | 21 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 0 | 0 | 12 |
| [`MIKRO-008`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 0 | 6 |
| [`MIKRO-009`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 0 | 0 | 6 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 0 | 16 |
| [`MIKRO-016`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L49-L65) | 0 | 0 | 0 | 16 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-002`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/create-config-factory.util.ts#L10-L18) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 15 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 1 | 0 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 17 | 0 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 86 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 3 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 46 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 9 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 2 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 3 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 175 | 20 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 85 | 0 | 296 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 41 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-006`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L63-L74) | 0 | 135 | 7 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 4 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 26 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 2 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 46 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 62 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 218 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 4 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 17 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 32 | 1 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1,320 | 73 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 32 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 343 | 34 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 558 | 0 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 4 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 2 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 55 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 246 | 0 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 39 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 206 | 0 |
| [`TYPEORM-010`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 20 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 1 | 30 | 805 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 0 | 39 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 121 | 6 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 35 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 54 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 127 | 7 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 113 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 201 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,819 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `@mikro-orm/core` 6.6.17 (rules cover 7.x), `@mikro-orm/nestjs` 6.1.2 (rules cover 7.x), `@mikro-orm/postgresql` 6.6.17 (rules cover 7.x), `graphql` 16.14.2 (rules cover 17.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/cli`, `@nestjs/schedule`, `@nestjs/terminus`, `jose` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/axios`, `@nestjs/cache-manager`, `@nestjs/core`, `@nestjs/cqrs`, `@nestjs/graphql`, `@nestjs/schedule`, `@nestjs/testing`, `@nestjs/throttler`, `@sentry/node`, `axios`, `mysql2`, `pg`, `rxjs`, `zod`, so their rules did not run.
- **Large repository.** 1 packages were left out because the repository is over the size limit.
- **Not checked:** `packages/core` (too much source for one run (52 MB)).
- **No rule pack.** 540 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/gateway`, `@ai-sdk/google`, `@ai-sdk/mcp`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/react`, `@ai-sdk/xai`, `@akveo/ng2-completer`, `@ali-hm/angular-tree-component`, `@angular-builders/custom-webpack`, `@angular-devkit/architect`, `@angular-devkit/build-angular`, `@angular-devkit/build-ng-packagr`, `@angular-devkit/core`, `@angular-devkit/schematics`, `@angular-eslint/eslint-plugin`, `@angular-eslint/eslint-plugin-template`, `@angular-eslint/template-parser`, `@angular-slider/ngx-slider`, `@angular/animations`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/language-service`, `@angular/material`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@angular/service-worker`, `@apollo/client`, `@apollo/subgraph`, `@as-integrations/express5`, `@aws-sdk/s3-request-presigner`, `@bluehalo/ngx-leaflet`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/config-lerna-scopes`, `@commitlint/travis-cli`, `@compodoc/compodoc`, `@cypress/browserify-preprocessor`, `@datorama/akita`, `@datorama/akita-ngdevtools`, `@electron/notarize`, `@electron/rebuild`, `@electron/remote`, `@eslint/js`, `@ever-co/connect-contracts`, `@ever-co/connect-sdk`, `@ever-co/connect-tools`, `@ever-co/legal`, `@ever-gauzy/plugin-integration-plane-api`, `@ever-gauzy/plugin-integration-plane-models`, `@ever-platform/x`, `@faker-js/faker`, `@fastify/swagger`, `@floating-ui/dom`, `@fortawesome/angular-fontawesome`, `@fortawesome/fontawesome-free`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fullcalendar/angular`, `@fullcalendar/bootstrap`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/interaction`, `@fullcalendar/moment-timezone`, `@fullcalendar/timegrid`, `@godaddy/terminus`, `@graphql-typed-document-node/core`, `@grpc/grpc-js`, `@jitsu/js`, `@keyv/redis`, `@kurkle/color`, `@mikro-orm/better-sqlite`, `@mikro-orm/knex`, `@mikro-orm/mongodb`, `@mikro-orm/mysql`, `@modelcontextprotocol/sdk`, `@nebular/auth`, `@nebular/bootstrap`, `@nebular/security`, `@nebular/theme`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@nestjsx/crud`, `@nestjsx/crud-typeorm`, `@ng-icons/core`, `@ng-icons/tabler-icons`, `@ng-maps/core`, `@ng-maps/google`, `@ng-select/ng-select`, `@ngneat/effects-ng`, `@ngneat/elf`, `@ngneat/until-destroy`, `@ngx-translate/core`, `@ngx-translate/http-loader`, `@nx/angular`, `@nx/cypress`, `@nx/devkit`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/jest`, `@nx/js`, `@nx/nest`, `@nx/node`, `@nx/playwright`, `@nx/web`, `@nx/webpack`, `@nx/workspace`, `@octokit/auth-app`, `@octokit/rest`, `@openrouter/ai-sdk-provider`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-metrics-otlp-grpc`, `@opentelemetry/exporter-metrics-otlp-proto`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/exporter-zipkin`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-mysql2`, `@opentelemetry/instrumentation-nestjs-core`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/instrumentation-redis`, `@opentelemetry/instrumentation-typeorm`, `@opentelemetry/propagator-b3`, `@opentelemetry/propagator-jaeger`, `@opentelemetry/resource-detector-container`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@playwright/test`, `@probot/get-private-key`, `@scalar/nestjs-api-reference`, `@schematics/angular`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@sentry/angular`, `@sentry/browser`, `@sentry/core`, `@sentry/electron`, `@sentry/profiling-node`, `@swc-node/register`, `@swc/core`, `@swc/helpers`, `@swimlane/ngx-charts`, `@tiptap/core`, `@tiptap/extension-bubble-menu`, `@tiptap/extension-code-block-lowlight`, `@tiptap/extension-collaboration`, `@tiptap/extension-details`, `@tiptap/extension-drag-handle`, `@tiptap/extension-emoji`, `@tiptap/extension-file-handler`, `@tiptap/extension-floating-menu`, `@tiptap/extension-highlight`, `@tiptap/extension-image`, `@tiptap/extension-invisible-characters`, `@tiptap/extension-mathematics`, `@tiptap/extension-mention`, `@tiptap/extension-node-range`, `@tiptap/extension-subscript`, `@tiptap/extension-superscript`, `@tiptap/extension-table`, `@tiptap/extension-table-of-contents`, `@tiptap/extension-task-item`, `@tiptap/extension-task-list`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/extension-typography`, `@tiptap/extension-unique-id`, `@tiptap/extension-youtube`, `@tiptap/extensions`, `@tiptap/html`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/static-renderer`, `@tiptap/suggestion`, `@tiptap/y-tiptap`, `@types/async`, `@types/bcrypt`, `@types/better-queue`, `@types/cookie-parser`, `@types/cors`, `@types/d3-color`, `@types/email-templates`, `@types/express`, `@types/express-session`, `@types/file-saver`, `@types/fs-extra`, `@types/google.analytics`, `@types/google.maps`, `@types/graphql`, `@types/hammerjs`, `@types/html-to-text`, `@types/i18n`, `@types/jest`, `@types/jsdom`, `@types/jsonwebtoken`, `@types/leaflet`, `@types/moment-duration-format`, `@types/multer`, `@types/node`, `@types/node-fetch`, `@types/nodemailer`, `@types/passport`, `@types/passport-facebook`, `@types/passport-github2`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/pdf-parse`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@types/socket.io`, `@types/supertest`, `@types/turndown`, `@types/underscore`, `@types/underscore.string`, `@types/unzipper`, `@types/web-push`, `@types/webpack`, `@types/ws`, `@types/yargs`, `@typescript-eslint/parser`, `@typescript-eslint/utils`, `ajv-formats`, `angular-eslint`, `angular2-smart-table`, `app-root-path`, `archiver`, `auto-launch`, `autoprefixer`, `bcrypt`, `bcryptjs`, `better-queue`, `better-sqlite3`, `bootstrap`, `brace`, `cache-manager`, `cacheable`, `call-bind-apply-helpers`, `camelcase`, `chalk`, `chart.js`, `chart.piecelabel.js`, `chartjs-plugin-annotation`, `cheerio-select`, `clarity-decode`, `class-transformer`, `class-validator`, `cloc`, `cloudinary`, `commitizen`, `compression`, `concurrently`, `connect-redis`, `consolidate`, `conventional-changelog`, `conventional-changelog-cli`, `copy-webpack-plugin`, `copyfiles`, `core-js`, `cron`, `cross-env`, `cross-fetch`, `cspell`, `csrf-csrf`, `css-minimizer-webpack-plugin`, `csv-parser`, `csv-writer`, `currency.js`, `custom-electron-titlebar`, `cypress`, `cypress-cucumber-preprocessor`, `cypress-file-upload`, `cz-conventional-changelog`, `d3`, `date-holidays`, `dayjs`, `dotenv`, `electron`, `electron-builder`, `electron-log`, `electron-reload`, `electron-store`, `electron-updater`, `electron-util`, `electronmon`, `email-templates`, `embedded-queue`, `envalid`, `esbuild`, `escape-html`, `eslint`, `eslint-plugin-cypress`, `exceljs`, `express-rate-limit`, `express-session`, `file-saver`, `filepond`, `filepond-plugin-file-encode`, `filepond-plugin-file-validate-size`, `filepond-plugin-file-validate-type`, `filepond-plugin-image-crop`, `filepond-plugin-image-exif-orientation`, `filepond-plugin-image-preview`, `filepond-plugin-image-resize`, `filepond-plugin-image-transform`, `finalhandler`, `fork-ts-checker-webpack-plugin`, `form-data`, `formidable`, `fs-extra`, `fullcalendar`, `generate-password`, `get-windows`, `graphql-playground-middleware-express`, `graphql-subscriptions`, `graphql-tag`, `graphql-tools`, `gulp-tag-version`, `hammerjs`, `handlebars`, `hash-it`, `highlight.js`, `hotkeys-js`, `html-to-text`, `html2canvas`, `htmlparser2`, `http-proxy`, `husky`, `immer`, `intl`, `ionicons`, `is-online`, `jasmine-core`, `jasmine-spec-reporter`, `jest`, `jest-environment-jsdom`, `jest-environment-node`, `jest-jasmine2`, `jest-preset-angular`, `jest-util`, `jimp`, `js-tiktoken`, `jsdom`, `jsonc-eslint-parser`, `kafkajs`, `karma`, `karma-chrome-launcher`, `karma-cli`, `karma-coverage-istanbul-reporter`, `karma-jasmine`, `karma-jasmine-html-reporter`, `katex`, `keycloak-js`, `keyv`, `knex`, `leaflet`, `lerna`, `lib0`, `libsql`, `lighthouse`, `lint-staged`, `locutus`, `lodash-es`, `lowlight`, `mailparser`, `mammoth`, `marked`, `mikro-orm-soft-delete`, `minimatch`, `minizlib`, `mjml`, `mkdirp`, `mobx`, `moment`, `moment-duration-format`, `moment-range`, `moment-timezone`, `mqtt`, `multer-s3`, `multer-storage-cloudinary`, `nats`, `nest-knexjs`, `nestjs-cls`, `nestjs-i18n`, `ng-packagr`, `ng2-charts`, `ng2-file-upload`, `ngx-ace-editor-wrapper`, `ngx-clipboard`, `ngx-color-picker`, `ngx-cookie-service`, `ngx-countdown`, `ngx-daterangepicker-material`, `ngx-draggable-dom`, `ngx-feature-toggle`, `ngx-filepond`, `ngx-infinite-scroll`, `ngx-moment`, `ngx-page-scroll`, `ngx-page-scroll-core`, `ngx-perfect-scrollbar`, `ngx-permissions`, `node-fetch`, `node-gyp`, `node-notifier`, `node-polyfill-webpack-plugin`, `nodemon`, `normalize.css`, `npm-run-all`, `nx`, `octokit`, `parse5`, `passport-auth0`, `passport-facebook`, `passport-github2`, `passport-google-oauth20`, `passport-jwt`, `passport-keycloak-oauth2-oidc`, `passport-linkedin-oauth2`, `passport-microsoft`, `passport-oauth2`, `passport-twitter`, `patch-package`, `pdf-parse`, `pdfjs-dist`, `pdfmake`, `pg-query-stream`, `pino-std-serializers`, `playwright-bdd`, `png-to-ico`, `postcss`, `postcss-import`, `postcss-preset-env`, `postcss-scss`, `postcss-url`, `posthog-js`, `posthog-node`, `prettier`, `pretty-quick`, `probot`, `pug`, `qs`, `randomcolor`, `reflect-metadata`, `resolve`, `rimraf`, `roboto-fontface`, `sanitize-html`, `screenfull`, `screenshot-desktop`, `semantic-release`, `serve-static`, `sharp`, `simple-git`, `simstudio-ts-sdk`, `slugify`, `smee-client`, `smooth-scrollbar`, `socicon`, `sound-play`, `sql.js`, `squirrelly`, `streamdown`, `streamifier`, `stylelint`, `swagger-ui-express`, `swc-loader`, `swiper`, `tar`, `terms-acceptance`, `terser`, `terser-webpack-plugin`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `tslint`, `tslint-config-prettier`, `tslint-language-service`, `turndown`, `turndown-plugin-gfm`, `twing`, `typedoc`, `typeface-exo`, `typescript`, `typescript-eslint`, `uiohook-napi`, `underscore`, `underscore.string`, `undici`, `unleash-client`, `unzipper`, `upwork-api`, `uuid`, `verdaccio`, `web-animations-js`, `web-push`, `webpack`, `webpack-bundle-analyzer`, `webpack-cli`, `webpack-dev-server`, `webpack-merge`, `webpack-node-externals`, `ws`, `y-protocols`, `yargs`, `yjs`, `zapier-platform-cli`, `zapier-platform-core`, `zod-to-json-schema`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ever-co/gauzy.git
cd gauzy
git checkout 39eb3b92f8bda9fb96eda2bc9f240778f7fd2d08
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
