# Roviq-HQ/roviq

The scan reported 47 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Roviq-HQ/roviq](https://github.com/Roviq-HQ/roviq) |
| Commit | [`a0eba3b`](https://github.com/Roviq-HQ/roviq/tree/a0eba3b16fb34c9582e35d7f59393344bb06257d) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 3,456 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,205 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 47 | Code Assist found that the code breaks the rule |
| Passed | 1,263 | The code follows the rule |
| Open | 709 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4,186 | The rule does not concern this place or the installed version |
| **Total** | **6,205** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Roviq-HQ__roviq.csv.gz](Roviq-HQ__roviq.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 47 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.31.0 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 47 places</summary>

- [apps/web/src/app/\[locale\]/admin/(dashboard)/institute-groups/new/page.tsx:155](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/admin/%28dashboard%29/institute-groups/new/page.tsx#L155)
- [apps/web/src/app/\[locale\]/admin/(dashboard)/institutes/new/page.tsx:318](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/admin/%28dashboard%29/institutes/new/page.tsx#L318)
- [apps/web/src/app/\[locale\]/admin/(dashboard)/institutes/new/page.tsx:320](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/admin/%28dashboard%29/institutes/new/page.tsx#L320)
- [apps/web/src/app/\[locale\]/admin/(dashboard)/institutes/new/page.tsx:324](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/admin/%28dashboard%29/institutes/new/page.tsx#L324)
- [apps/web/src/app/\[locale\]/admin/(dashboard)/resellers/new/page.tsx:130](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/admin/%28dashboard%29/resellers/new/page.tsx#L130)
- [apps/web/src/app/\[locale\]/admin/(dashboard)/resellers/new/page.tsx:131](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/admin/%28dashboard%29/resellers/new/page.tsx#L131)
- [apps/web/src/app/\[locale\]/admin/(dashboard)/resellers/new/page.tsx:132](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/admin/%28dashboard%29/resellers/new/page.tsx#L132)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/academic-years/edit-year-sheet.tsx:176](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/academic-years/edit-year-sheet.tsx#L176)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/academic-years/edit-year-sheet.tsx:180](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/academic-years/edit-year-sheet.tsx#L180)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/academic-years/edit-year-sheet.tsx:184](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/academic-years/edit-year-sheet.tsx#L184)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/academics/\[standardId\]/page.tsx:966](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/academics/%5BstandardId%5D/page.tsx#L966)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/certificates/other/page.tsx:647](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/certificates/other/page.tsx#L647)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/certificates/other/page.tsx:651](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/certificates/other/page.tsx#L651)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/certificates/other/page.tsx:655](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/certificates/other/page.tsx#L655)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/certificates/other/page.tsx:657](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/certificates/other/page.tsx#L657)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/certificates/tc/page.tsx:456](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/certificates/tc/page.tsx#L456)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/certificates/templates/template-form.tsx:252](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/certificates/templates/template-form.tsx#L252)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/certificates/templates/template-form.tsx:253](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/certificates/templates/template-form.tsx#L253)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/groups/new/page.tsx:314](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/groups/new/page.tsx#L314)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/groups/new/page.tsx:318](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/groups/new/page.tsx#L318)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/guardians/\[id\]/guardian-detail-view.tsx:457](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/guardians/%5Bid%5D/guardian-detail-view.tsx#L457)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/staff/\[id\]/page.tsx:533](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/staff/%5Bid%5D/page.tsx#L533)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/students/\[id\]/student-detail-view.tsx:985](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/students/%5Bid%5D/student-detail-view.tsx#L985)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/students/\[id\]/student-detail-view.tsx:986](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/students/%5Bid%5D/student-detail-view.tsx#L986)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/students/\[id\]/student-detail-view.tsx:987](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/students/%5Bid%5D/student-detail-view.tsx#L987)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/students/new/guardian-fields.tsx:32](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/students/new/guardian-fields.tsx#L32)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/students/new/page.tsx:185](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/students/new/page.tsx#L185)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/students/new/page.tsx:189](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/students/new/page.tsx#L189)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/people/students/new/page.tsx:193](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/people/students/new/page.tsx#L193)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/components/address-form.tsx:134](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/components/address-form.tsx#L134)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/components/branding-preview.tsx:42](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/components/branding-preview.tsx#L42)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/components/branding-preview.tsx:43](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/components/branding-preview.tsx#L43)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-branding-tab.tsx:94](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-branding-tab.tsx#L94)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-branding-tab.tsx:95](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-branding-tab.tsx#L95)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-branding-tab.tsx:99](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-branding-tab.tsx#L99)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-branding-tab.tsx:133](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-branding-tab.tsx#L133)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-branding-tab.tsx:137](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-branding-tab.tsx#L137)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-branding-tab.tsx:141](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-branding-tab.tsx#L141)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-config-tab.tsx:99](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-config-tab.tsx#L99)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-info-tab.tsx:130](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-info-tab.tsx#L130)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/institute/institute-info-tab.tsx:174](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/institute/institute-info-tab.tsx#L174)
- [apps/web/src/app/\[locale\]/institute/(dashboard)/settings/privacy/erasure-setup-card.tsx:197](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/institute/%28dashboard%29/settings/privacy/erasure-setup-card.tsx#L197)
- [apps/web/src/app/\[locale\]/reseller/(dashboard)/institutes/new/page.tsx:212](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/reseller/%28dashboard%29/institutes/new/page.tsx#L212)
- [apps/web/src/app/\[locale\]/reseller/(dashboard)/institutes/new/page.tsx:214](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/reseller/%28dashboard%29/institutes/new/page.tsx#L214)
- [apps/web/src/app/\[locale\]/reseller/(dashboard)/settings/branding/page.tsx:142](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/reseller/%28dashboard%29/settings/branding/page.tsx#L142)
- [apps/web/src/app/\[locale\]/reseller/(dashboard)/settings/branding/page.tsx:143](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/reseller/%28dashboard%29/settings/branding/page.tsx#L143)
- [apps/web/src/app/\[locale\]/reseller/(dashboard)/settings/profile/page.tsx:139](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/src/app/%5Blocale%5D/reseller/%28dashboard%29/settings/profile/page.tsx#L139)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 515 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 130 | Another function builds it. |
| A value cannot be read with certainty | 35 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 12 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **709** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/web/next.config.js:3](https://github.com/Roviq-HQ/roviq/blob/a0eba3b16fb34c9582e35d7f59393344bb06257d/apps/web/next.config.js#L3))

To see all 709 open checks, filter [Roviq-HQ__roviq.csv.gz](Roviq-HQ__roviq.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.0 | 0 | 45 | 683 | 4,131 |
| `react` | 19.3.1 | 0 | 1,003 | 6 | 0 |
| `zod` | 4.6.7 | 0 | 194 | 0 | 0 |
| `graphql` | 16.13.2 | 0 | 0 | 0 | 52 |
| `@tanstack/react-form` | 1.31.0 | 47 | 2 | 1 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 11 | 5 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 13 | 1 |
| `pg` | 8.23.1 | 0 | 8 | 1 | 2 |
| `@apollo/server` | 5.5.4 | 0 | 0 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1185.0 | 0 | 0 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.14 | 0 | 0 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 0 |
| `ioredis` | 6.1.1 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 0 | 0 | 0 |
| `nodemailer` | 10.6.1 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **47** | **1,263** | **709** | **4,186** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 26 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 26 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 6 | 1,878 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 116 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 6 | 1,878 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 226 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 13 | 113 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 45 | 5 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 8 | 2 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 126 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 28 | 113 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 127 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 6 | 119 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 2 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 2 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 2 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 2 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 2 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 2 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 179 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 229 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 572 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 2 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 47 | 0 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 3 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 3 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 3 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 1 | 2 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 119 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 50 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.4 (rules cover 6.x), `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x), `graphql` 16.13.2 (rules cover 17.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `@nestjs/config`, `@nestjs/core`, `@nestjs/graphql`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/passport`, `@nestjs/terminus`, `@nestjs/testing`, `@testing-library/react`, `@testing-library/user-event`, `axios`, `date-fns`, `ioredis`, `jsonwebtoken`, `nodemailer`, `passport`, `react-dom`, `rxjs`, `supertest`, `tailwindcss`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 132 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@as-integrations/express5`, `@aws-sdk/s3-request-presigner`, `@axe-core/playwright`, `@biomejs/biome`, `@casl/ability`, `@casl/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@golevelup/ts-vitest`, `@graphql-codegen/add`, `@graphql-codegen/cli`, `@graphql-codegen/near-operation-file-preset`, `@graphql-codegen/schema-ast`, `@graphql-codegen/typed-document-node`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-typed-document-node/core`, `@myriaddreamin/typst-ts-node-compiler`, `@nats-io/jetstream`, `@nats-io/nats-core`, `@nats-io/transport-node`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@node-rs/argon2`, `@nx/devkit`, `@nx/js`, `@nx/playwright`, `@nx/vitest`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/core`, `@opentelemetry/exporter-logs-otlp-grpc`, `@opentelemetry/exporter-metrics-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@parcel/watcher`, `@playwright/test`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@swc-node/register`, `@swc/core`, `@tailwindcss/postcss`, `@temporalio/activity`, `@temporalio/client`, `@temporalio/common`, `@temporalio/worker`, `@temporalio/workflow`, `@testing-library/jest-dom`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/opossum`, `@types/papaparse`, `@types/passport-jwt`, `@types/pdfkit`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/ws`, `@ucast/core`, `@ucast/sql`, `@vitest/coverage-v8`, `cashfree-pg`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `cmdk`, `croner`, `dataloader`, `date-fns-tz`, `dotenv`, `drizzle-kit`, `firebase`, `geist`, `google-auth-library`, `graphql-scalars`, `graphql-subscriptions`, `graphql-type-json`, `graphql-ws`, `happy-dom`, `husky`, `import-in-the-middle`, `json-bigint-patch`, `knip`, `lint-staged`, `lucide-react`, `nestjs-pino`, `next-intl`, `next-themes`, `nuqs`, `nx`, `opossum`, `papaparse`, `passport-jwt`, `pdfkit`, `pino-http`, `pino-pretty`, `postcss`, `qrcode`, `qrcode.react`, `radix-ui`, `razorpay`, `react-day-picker`, `react-easy-crop`, `react-error-boundary`, `recharts`, `reflect-metadata`, `shadcn`, `sharp`, `sonner`, `tailwind-merge`, `tslib`, `tw-animate-css`, `typescript`, `typescript-7`, `unplugin-swc`, `vitest-axe`, `ws`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Roviq-HQ/roviq.git
cd roviq
git checkout a0eba3b16fb34c9582e35d7f59393344bb06257d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
