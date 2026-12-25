# ever-co/traduora

The scan reported 66 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [ever-co/traduora](https://github.com/ever-co/traduora), "Ever® Traduora - Open Translation Management Platform" |
| Commit | [`70e86b5`](https://github.com/ever-co/traduora/tree/70e86b5a3b28365c56109336ab19a4b557b3ded6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 613 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,198 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 66 | Code Assist found that the code breaks the rule |
| Passed | 108 | The code follows the rule |
| Open | 81 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 943 | The rule does not concern this place or the installed version |
| **Total** | **1,198** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ever-co__traduora.csv](ever-co__traduora.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 66 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 65, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The first 50 of 66 places</summary>

- [webapp/src/app/app.component.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/app.component.ts#L4)
- [webapp/src/app/auth/components/accept-terms/accept-terms.component.ts:6](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/components/accept-terms/accept-terms.component.ts#L6)
- [webapp/src/app/auth/components/account-deletion/account-deletion.component.ts:6](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/components/account-deletion/account-deletion.component.ts#L6)
- [webapp/src/app/auth/components/check-inbox/check-inbox.component.ts:7](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/components/check-inbox/check-inbox.component.ts#L7)
- [webapp/src/app/auth/components/user-settings/user-settings.component.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/components/user-settings/user-settings.component.ts#L5)
- [webapp/src/app/auth/guards/account-ready.guard.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/guards/account-ready.guard.ts#L5)
- [webapp/src/app/auth/guards/auth.guard.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/guards/auth.guard.ts#L5)
- [webapp/src/app/auth/guards/no-auth.guard.ts:6](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/guards/no-auth.guard.ts#L6)
- [webapp/src/app/auth/services/auth.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/services/auth.service.ts#L4)
- [webapp/src/app/auth/services/error.interceptor.ts:7](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/services/error.interceptor.ts#L7)
- [webapp/src/app/auth/stores/auth.state.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L5)
- [webapp/src/app/ever-connect-provision/services/provision.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/ever-connect-provision/services/provision.service.ts#L4)
- [webapp/src/app/ever-platform/services/ever-platform.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/ever-platform/services/ever-platform.service.ts#L4)
- [webapp/src/app/ever-platform/services/ever-stats.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/ever-platform/services/ever-stats.service.ts#L4)
- [webapp/src/app/operator/components/operator-audit/operator-audit.component.ts:7](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/operator/components/operator-audit/operator-audit.component.ts#L7)
- [webapp/src/app/operator/components/operator-organization/operator-organization.component.ts:8](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/operator/components/operator-organization/operator-organization.component.ts#L8)
- [webapp/src/app/operator/components/operator-organizations/operator-organizations.component.ts:7](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/operator/components/operator-organizations/operator-organizations.component.ts#L7)
- [webapp/src/app/operator/guards/operator.guard.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/operator/guards/operator.guard.ts#L5)
- [webapp/src/app/operator/services/operator.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/operator/services/operator.service.ts#L4)
- [webapp/src/app/organizations/billing/billing.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/billing/billing.service.ts#L4)
- [webapp/src/app/organizations/billing/organization-billing.component.ts:8](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/billing/organization-billing.component.ts#L8)
- [webapp/src/app/organizations/components/new-organization/new-organization.component.ts:7](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/components/new-organization/new-organization.component.ts#L7)
- [webapp/src/app/organizations/components/organization-ever-connect/organization-ever-connect.component.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/components/organization-ever-connect/organization-ever-connect.component.ts#L5)
- [webapp/src/app/organizations/components/organization-members/organization-members.component.ts:8](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/components/organization-members/organization-members.component.ts#L8)
- [webapp/src/app/organizations/components/organization-projects/organization-projects.component.ts:9](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/components/organization-projects/organization-projects.component.ts#L9)
- [webapp/src/app/organizations/components/organization-settings/organization-settings.component.ts:9](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/components/organization-settings/organization-settings.component.ts#L9)
- [webapp/src/app/organizations/components/organization-shell/organization-shell.component.ts:7](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/components/organization-shell/organization-shell.component.ts#L7)
- [webapp/src/app/organizations/components/organization-switcher/organization-switcher.component.ts:8](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/components/organization-switcher/organization-switcher.component.ts#L8)
- [webapp/src/app/organizations/guards/organization.guards.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/guards/organization.guards.ts#L5)
- [webapp/src/app/organizations/services/organization-ever-connect.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/services/organization-ever-connect.service.ts#L4)
- [webapp/src/app/organizations/services/organizations.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/services/organizations.service.ts#L4)
- [webapp/src/app/organizations/services/saas-mode.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/services/saas-mode.service.ts#L4)
- [webapp/src/app/organizations/stores/organizations.state.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/stores/organizations.state.ts#L4)
- [webapp/src/app/projects/components/api-clients-overview/api-clients-overview.component.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/api-clients-overview/api-clients-overview.component.ts#L4)
- [webapp/src/app/projects/components/export-container/export-container.component.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/export-container/export-container.component.ts#L4)
- [webapp/src/app/projects/components/export-locale/export-locale.component.ts:3](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/export-locale/export-locale.component.ts#L3)
- [webapp/src/app/projects/components/import-container/import-container.component.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/import-container/import-container.component.ts#L5)
- [webapp/src/app/projects/components/labels-list/labels-list.component.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/labels-list/labels-list.component.ts#L4)
- [webapp/src/app/projects/components/project-container/project-container.component.ts:8](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/project-container/project-container.component.ts#L8)
- [webapp/src/app/projects/components/project-locales/project-locales.component.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/project-locales/project-locales.component.ts#L5)
- [webapp/src/app/projects/components/project-settings/project-settings.component.ts:6](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/project-settings/project-settings.component.ts#L6)
- [webapp/src/app/projects/components/team-overview/team-overview.component.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/team-overview/team-overview.component.ts#L5)
- [webapp/src/app/projects/components/terms-list/terms-list.component.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/terms-list/terms-list.component.ts#L4)
- [webapp/src/app/projects/components/translations-list/translations-list.component.ts:7](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/translations-list/translations-list.component.ts#L7)
- [webapp/src/app/projects/services/export.service.ts:5](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/services/export.service.ts#L5)
- [webapp/src/app/projects/services/project-client.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/services/project-client.service.ts#L4)
- [webapp/src/app/projects/services/project-invite.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/services/project-invite.service.ts#L4)
- [webapp/src/app/projects/services/project-label.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/services/project-label.service.ts#L4)
- [webapp/src/app/projects/services/project-stats.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/services/project-stats.service.ts#L4)
- [webapp/src/app/projects/services/project-user.service.ts:4](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/services/project-user.service.ts#L4)

The list of checks contains all of them.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 67 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| **Total** | **81** | |

<details>
<summary>All 81 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `HELMET-002` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Unresolved argument of helmet#default |
| 2 | `HELMET-005` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default strictTransportSecurity, hsts |
| 3 | `HELMET-006` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xContentTypeOptions, noSniff |
| 4 | `HELMET-007` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xDnsPrefetchControl, dnsPrefetchControl |
| 5 | `HELMET-008` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xDownloadOptions, ieNoOpen |
| 6 | `HELMET-009` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xFrameOptions, frameguard |
| 7 | `HELMET-010` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xPermittedCrossDomainPolicies, permittedCrossDomainPolicies |
| 8 | `HELMET-011` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xPoweredBy, hidePoweredBy |
| 9 | `HELMET-012` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xXssProtection, xssFilter |
| 10 | `HELMET-013` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xPoweredBy, hidePoweredBy |
| 11 | `HELMET-014` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xDownloadOptions, ieNoOpen |
| 12 | `HELMET-015` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default originAgentCluster |
| 13 | `HELMET-016` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xContentTypeOptions, noSniff |
| 14 | `HELMET-017` | [api/src/security/http-hardening.ts:94](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/security/http-hardening.ts#L94) | Cannot verify helmet#default xXssProtection, xssFilter |
| 15 | `IOREDIS-009` | [api/src/redis/redis.module.ts:35](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/redis/redis.module.ts#L35) | Cannot verify ioredis#default protocol |
| 16 | `IOREDIS-010` | [api/src/redis/redis.module.ts:35](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/redis/redis.module.ts#L35) | Cannot verify ioredis#default sentinels |
| 17 | `IOREDIS-011` | [api/src/redis/redis.module.ts:35](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/redis/redis.module.ts#L35) | Cannot verify ioredis#default name |
| 18 | `IOREDIS-016` | [api/src/redis/redis.module.ts:35](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/redis/redis.module.ts#L35) | Cannot verify ioredis#default retryStrategy |
| 19 | `IOREDIS-017` | [api/src/redis/redis.module.ts:35](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/redis/redis.module.ts#L35) | Cannot verify ioredis#default maxRetriesPerRequest |
| 20 | `IOREDIS-019` | [api/src/redis/redis.module.ts:35](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/redis/redis.module.ts#L35) | Cannot verify ioredis#default himportFieldsets |
| 21 | `NODEMAILER-002` | [api/src/services/mail.service.ts:49](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/services/mail.service.ts#L49) | A condition decides whether nodemailer#createTransport runs |
| 22 | `NODEMAILER-003` | [api/src/services/mail.service.ts:49](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/services/mail.service.ts#L49) | A condition decides whether nodemailer#createTransport runs |
| 23 | `NODEMAILER-004` | [api/src/services/mail.service.ts:49](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/services/mail.service.ts#L49) | A condition decides whether nodemailer#createTransport runs |
| 24 | `NODEMAILER-007` | [api/src/services/mail.service.ts:49](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/services/mail.service.ts#L49) | A condition decides whether nodemailer#createTransport runs |
| 25 | `NODEMAILER-008` | [api/src/services/mail.service.ts:49](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/services/mail.service.ts#L49) | A condition decides whether nodemailer#createTransport runs |
| 26 | `NODEMAILER-009` | [api/src/services/mail.service.ts:49](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/services/mail.service.ts#L49) | A condition decides whether nodemailer#createTransport runs |
| 27 | `NODEMAILER-010` | [api/src/services/mail.service.ts:49](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/api/src/services/mail.service.ts#L49) | A condition decides whether nodemailer#createTransport runs |
| 28 | `RXJS-006` | [webapp/src/app/auth/guards/account-ready.guard.spec.ts:17](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/guards/account-ready.guard.spec.ts#L17) | A condition decides whether rxjs#firstValueFrom runs |
| 29 | `RXJS-006` | [webapp/src/app/auth/guards/no-auth.guard.spec.ts:17](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/guards/no-auth.guard.spec.ts#L17) | A condition decides whether rxjs#firstValueFrom runs |
| 30 | `RXJS-006` | [webapp/src/app/operator/guards/operator.guard.spec.ts:19](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/operator/guards/operator.guard.spec.ts#L19) | A condition decides whether rxjs#firstValueFrom runs |
| 31 | `RXJS-006` | [webapp/src/app/organizations/guards/organization.guards.spec.ts:18](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/guards/organization.guards.spec.ts#L18) | A condition decides whether rxjs#firstValueFrom runs |
| 32 | `RXJS-008` | [webapp/src/app/auth/services/error.interceptor.ts:31](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/services/error.interceptor.ts#L31) | Unresolved argument of rxjs#throwError |
| 33 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:317](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L317) | Unresolved argument of rxjs#throwError |
| 34 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:332](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L332) | Unresolved argument of rxjs#throwError |
| 35 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:359](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L359) | Unresolved argument of rxjs#throwError |
| 36 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:372](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L372) | Unresolved argument of rxjs#throwError |
| 37 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:394](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L394) | Unresolved argument of rxjs#throwError |
| 38 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:569](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L569) | Unresolved argument of rxjs#throwError |
| 39 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:584](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L584) | Unresolved argument of rxjs#throwError |
| 40 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:596](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L596) | Unresolved argument of rxjs#throwError |
| 41 | `RXJS-008` | [webapp/src/app/auth/stores/auth.state.ts:629](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/auth/stores/auth.state.ts#L629) | Unresolved argument of rxjs#throwError |
| 42 | `RXJS-008` | [webapp/src/app/ever-platform/services/ever-platform.service.ts:197](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/ever-platform/services/ever-platform.service.ts#L197) | A condition decides whether rxjs#throwError runs |
| 43 | `RXJS-008` | [webapp/src/app/organizations/services/organization-ever-connect.service.ts:55](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/organizations/services/organization-ever-connect.service.ts#L55) | A condition decides whether rxjs#throwError runs |
| 44 | `RXJS-008` | [webapp/src/app/projects/components/export-locale/export-locale.component.ts:63](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/components/export-locale/export-locale.component.ts#L63) | Unresolved argument of rxjs#throwError |
| 45 | `RXJS-008` | [webapp/src/app/projects/stores/project-client.state.ts:97](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-client.state.ts#L97) | Unresolved argument of rxjs#throwError |
| 46 | `RXJS-008` | [webapp/src/app/projects/stores/project-client.state.ts:110](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-client.state.ts#L110) | Unresolved argument of rxjs#throwError |
| 47 | `RXJS-008` | [webapp/src/app/projects/stores/project-client.state.ts:132](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-client.state.ts#L132) | Unresolved argument of rxjs#throwError |
| 48 | `RXJS-008` | [webapp/src/app/projects/stores/project-client.state.ts:148](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-client.state.ts#L148) | Unresolved argument of rxjs#throwError |
| 49 | `RXJS-008` | [webapp/src/app/projects/stores/project-invite.state.ts:106](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-invite.state.ts#L106) | Unresolved argument of rxjs#throwError |
| 50 | `RXJS-008` | [webapp/src/app/projects/stores/project-invite.state.ts:134](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-invite.state.ts#L134) | Unresolved argument of rxjs#throwError |
| 51 | `RXJS-008` | [webapp/src/app/projects/stores/project-invite.state.ts:156](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-invite.state.ts#L156) | Unresolved argument of rxjs#throwError |
| 52 | `RXJS-008` | [webapp/src/app/projects/stores/project-invite.state.ts:172](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-invite.state.ts#L172) | Unresolved argument of rxjs#throwError |
| 53 | `RXJS-008` | [webapp/src/app/projects/stores/project-label.state.ts:136](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-label.state.ts#L136) | Unresolved argument of rxjs#throwError |
| 54 | `RXJS-008` | [webapp/src/app/projects/stores/project-label.state.ts:152](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-label.state.ts#L152) | Unresolved argument of rxjs#throwError |
| 55 | `RXJS-008` | [webapp/src/app/projects/stores/project-label.state.ts:174](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-label.state.ts#L174) | Unresolved argument of rxjs#throwError |
| 56 | `RXJS-008` | [webapp/src/app/projects/stores/project-label.state.ts:190](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-label.state.ts#L190) | Unresolved argument of rxjs#throwError |
| 57 | `RXJS-008` | [webapp/src/app/projects/stores/project-label.state.ts:203](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-label.state.ts#L203) | Unresolved argument of rxjs#throwError |
| 58 | `RXJS-008` | [webapp/src/app/projects/stores/project-label.state.ts:216](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-label.state.ts#L216) | Unresolved argument of rxjs#throwError |
| 59 | `RXJS-008` | [webapp/src/app/projects/stores/project-label.state.ts:229](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-label.state.ts#L229) | Unresolved argument of rxjs#throwError |
| 60 | `RXJS-008` | [webapp/src/app/projects/stores/project-label.state.ts:242](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-label.state.ts#L242) | Unresolved argument of rxjs#throwError |
| 61 | `RXJS-008` | [webapp/src/app/projects/stores/project-user.state.ts:113](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-user.state.ts#L113) | Unresolved argument of rxjs#throwError |
| 62 | `RXJS-008` | [webapp/src/app/projects/stores/project-user.state.ts:135](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-user.state.ts#L135) | Unresolved argument of rxjs#throwError |
| 63 | `RXJS-008` | [webapp/src/app/projects/stores/project-user.state.ts:151](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/project-user.state.ts#L151) | Unresolved argument of rxjs#throwError |
| 64 | `RXJS-008` | [webapp/src/app/projects/stores/projects.state.ts:130](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/projects.state.ts#L130) | Unresolved argument of rxjs#throwError |
| 65 | `RXJS-008` | [webapp/src/app/projects/stores/projects.state.ts:145](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/projects.state.ts#L145) | Unresolved argument of rxjs#throwError |
| 66 | `RXJS-008` | [webapp/src/app/projects/stores/projects.state.ts:163](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/projects.state.ts#L163) | Unresolved argument of rxjs#throwError |
| 67 | `RXJS-008` | [webapp/src/app/projects/stores/projects.state.ts:178](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/projects.state.ts#L178) | Unresolved argument of rxjs#throwError |
| 68 | `RXJS-008` | [webapp/src/app/projects/stores/projects.state.ts:217](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/projects.state.ts#L217) | Unresolved argument of rxjs#throwError |
| 69 | `RXJS-008` | [webapp/src/app/projects/stores/projects.state.ts:251](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/projects.state.ts#L251) | Unresolved argument of rxjs#throwError |
| 70 | `RXJS-008` | [webapp/src/app/projects/stores/projects.state.ts:265](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/projects.state.ts#L265) | Unresolved argument of rxjs#throwError |
| 71 | `RXJS-008` | [webapp/src/app/projects/stores/terms.state.ts:165](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/terms.state.ts#L165) | Unresolved argument of rxjs#throwError |
| 72 | `RXJS-008` | [webapp/src/app/projects/stores/terms.state.ts:179](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/terms.state.ts#L179) | Unresolved argument of rxjs#throwError |
| 73 | `RXJS-008` | [webapp/src/app/projects/stores/terms.state.ts:201](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/terms.state.ts#L201) | Unresolved argument of rxjs#throwError |
| 74 | `RXJS-008` | [webapp/src/app/projects/stores/terms.state.ts:218](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/terms.state.ts#L218) | Unresolved argument of rxjs#throwError |
| 75 | `RXJS-008` | [webapp/src/app/projects/stores/translations.state.ts:128](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/translations.state.ts#L128) | Unresolved argument of rxjs#throwError |
| 76 | `RXJS-008` | [webapp/src/app/projects/stores/translations.state.ts:141](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/translations.state.ts#L141) | Unresolved argument of rxjs#throwError |
| 77 | `RXJS-008` | [webapp/src/app/projects/stores/translations.state.ts:154](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/translations.state.ts#L154) | Unresolved argument of rxjs#throwError |
| 78 | `RXJS-008` | [webapp/src/app/projects/stores/translations.state.ts:173](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/translations.state.ts#L173) | Unresolved argument of rxjs#throwError |
| 79 | `RXJS-008` | [webapp/src/app/projects/stores/translations.state.ts:193](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/translations.state.ts#L193) | Unresolved argument of rxjs#throwError |
| 80 | `RXJS-008` | [webapp/src/app/projects/stores/translations.state.ts:237](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/projects/stores/translations.state.ts#L237) | Unresolved argument of rxjs#throwError |
| 81 | `RXJS-008` | [webapp/src/app/shared/guards/can.guard.spec.ts:32](https://github.com/ever-co/traduora/blob/70e86b5a3b28365c56109336ab19a4b557b3ded6/webapp/src/app/shared/guards/can.guard.spec.ts#L32) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.12 | 0 | 0 | 0 | 441 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 299 |
| `@nestjs/typeorm` | 11.0.3 | 0 | 0 | 0 | 166 |
| `rxjs` | 7.8.2 | 66 | 37 | 54 | 0 |
| `react` | 19.3.1 | 0 | 28 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 27 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 1 | 14 | 0 |
| `ioredis` | 6.1.1 | 0 | 4 | 6 | 5 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 9 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 9 |
| `nodemailer` | 10.6.6 | 0 | 1 | 7 | 0 |
| `axios` | 1.22.0 | 0 | 5 | 0 | 2 |
| `@nestjs/testing` | 11.2.12 | 0 | 0 | 0 | 4 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 3 |
| `@nestjs/swagger` | 11.4.8 | 0 | 0 | 0 | 2 |
| `@nestjs/axios` | 4.0.1 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 1 |
| `mysql2` | 3.26.5 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `stripe` | 23.3.0 | 0 | 1 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **66** | **108** | **81** | **943** |

<details>
<summary>Results by rule (111 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 1 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 1 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 1 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 1 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 1 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 1 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 1 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 1 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 1 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 1 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 1 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 1 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 1 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 1 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 0 | 1 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 0 | 1 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 0 | 1 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 4 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 0 | 0 | 1 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 22 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 119 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 119 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 2 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 28 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 7 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 15 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 15 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 15 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 15 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 15 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 29 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 22 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 2 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 6 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 4 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 12 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 12 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 4 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 80 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 80 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 0 | 0 | 1 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 16 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 3 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 17 | 4 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 17 | 50 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 66 | 0 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 64 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 45 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 132 |
| [`TYPEORM-010`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 31 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 0 | 10 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 16 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 4.0.1 (rules cover 12.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.2.12 (rules cover 12.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/swagger` 11.4.8 (rules cover 12.x), `@nestjs/testing` 11.2.12 (rules cover 12.x), `@nestjs/typeorm` 11.0.3 (rules cover 12.x), `jose` 5.10.0 (rules cover 6.x), `typeorm` 0.3.31 (rules cover 1.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 154 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-eslint/builder`, `@angular-eslint/eslint-plugin`, `@angular-eslint/eslint-plugin-template`, `@angular-eslint/schematics`, `@angular-eslint/template-parser`, `@angular/animations`, `@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/language-service`, `@angular/localize`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/config-lerna-scopes`, `@commitlint/travis-cli`, `@docusaurus/core`, `@docusaurus/module-type-aliases`, `@docusaurus/plugin-client-redirects`, `@docusaurus/plugin-content-docs`, `@docusaurus/preset-classic`, `@docusaurus/theme-common`, `@docusaurus/theme-mermaid`, `@docusaurus/theme-search-algolia`, `@docusaurus/tsconfig`, `@docusaurus/types`, `@easyops-cn/docusaurus-search-local`, `@ever-co/connect-sdk`, `@ever-co/legal`, `@mdx-js/react`, `@nest-lab/throttler-storage-redis`, `@nestjs/common`, `@nestjs/platform-express`, `@ng-bootstrap/ng-bootstrap`, `@ngxs/devtools-plugin`, `@ngxs/router-plugin`, `@ngxs/store`, `@popperjs/core`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@tailwindcss/postcss`, `@types/bcrypt`, `@types/better-sqlite3`, `@types/csv-stringify`, `@types/express`, `@types/express-serve-static-core`, `@types/file-saver`, `@types/handlebars`, `@types/iconv-lite`, `@types/jasmine`, `@types/jest`, `@types/js-yaml`, `@types/lodash`, `@types/moment`, `@types/morgan`, `@types/node`, `@types/nodemailer`, `@types/popper.js`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `ajv`, `bcrypt`, `better-sqlite3`, `bootstrap`, `chalk`, `class-transformer`, `class-validator`, `cloc`, `clsx`, `commitizen`, `concurrently`, `conventional-changelog`, `conventional-changelog-cli`, `copyfiles`, `core-js`, `cross-env`, `csv`, `csv-stringify`, `cz-conventional-changelog`, `docusaurus-plugin-sentry`, `dotenv`, `ejs`, `eslint`, `file-saver`, `flag-icon-css`, `generate-password`, `gettext-parser`, `handlebars`, `husky`, `iconv-lite`, `istanbul-lib-instrument`, `jasmine-core`, `jest`, `js-yaml`, `jwt-decode`, `karma`, `karma-chrome-launcher`, `karma-coverage-istanbul-reporter`, `karma-jasmine`, `karma-jasmine-html-reporter`, `lerna`, `lerna-changelog`, `lodash`, `moment`, `morgan`, `nock`, `node-native2ascii`, `nodemon`, `normalize.css`, `normalizecss`, `passport-jwt`, `php-array-parser`, `postcss`, `prettier`, `prettier-tslint`, `pretty-quick`, `preview-email`, `prism-react-renderer`, `properties`, `query-string`, `querystring`, `reflect-metadata`, `rimraf`, `semantic-release`, `semver-regex`, `snyk`, `strings-file`, `swagger-ui-express`, `tailwind-merge`, `ts-enum-util`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `tslint`, `typescript`, `webpack`, `webpack-cli`, `webpack-node-externals`, `xliff`, `xml-js`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ever-co/traduora.git
cd traduora
git checkout 70e86b5a3b28365c56109336ab19a4b557b3ded6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
