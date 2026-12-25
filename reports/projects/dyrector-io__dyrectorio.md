# dyrector-io/dyrectorio

The scan reported no problems. 62 of the 486 checks stayed open.

| | |
|---|---|
| Project | [dyrector-io/dyrectorio](https://github.com/dyrector-io/dyrectorio) |
| Commit | [`6aa0ec7`](https://github.com/dyrector-io/dyrectorio/tree/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 749 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 486 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 363 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 61 | The rule does not concern this place or the installed version |
| **Total** | **486** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dyrector-io__dyrectorio.csv](dyrector-io__dyrectorio.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 56 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 5 | For example, a function builds the configuration. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:96](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L96) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:136](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L136) | Unresolved argument of @nestjs/axios#HttpService |
| 3 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:157](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L157) | Unresolved argument of @nestjs/axios#HttpService |
| 4 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:185](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L185) | Unresolved argument of @nestjs/axios#HttpService |
| 5 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:205](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L205) | Unresolved argument of @nestjs/axios#HttpService |
| 6 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:214](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L214) | Unresolved argument of @nestjs/axios#HttpService |
| 7 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:259](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L259) | Unresolved argument of @nestjs/axios#HttpService |
| 8 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:309](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L309) | Unresolved argument of @nestjs/axios#HttpService |
| 9 | `NEST-AXIOS-003` | [web/crux/src/app/registry/guards/registry.auth.validation.guard.ts:333](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/guards/registry.auth.validation.guard.ts#L333) | Unresolved argument of @nestjs/axios#HttpService |
| 10 | `NEST-FILTER-001` | [web/crux/src/app/agent/agent.grpc.controller.ts:30](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/agent/agent.grpc.controller.ts#L30) | Unproven argument context |
| 11 | `NEST-GUARD-002` | [web/crux/src/main.ts:105](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/main.ts#L105) | Unproven argument context |
| 12 | `NEST-INT-002` | [web/crux/src/main.ts:106](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/main.ts#L106) | Unproven argument context |
| 13 | `NEST-JWT-001` | [web/crux/src/app/agent/agent.service.ts:154](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/agent/agent.service.ts#L154) | Unresolved payload or options |
| 14 | `NEST-JWT-001` | [web/crux/src/app/agent/agent.service.ts:336](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/agent/agent.service.ts#L336) | Unresolved payload or options |
| 15 | `NEST-JWT-001` | [web/crux/src/app/agent/agent.service.ts:512](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/agent/agent.service.ts#L512) | Unresolved payload or options |
| 16 | `NEST-JWT-001` | [web/crux/src/app/deploy/deploy.service.ts:1121](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/deploy/deploy.service.ts#L1121) | Unresolved payload or options |
| 17 | `NEST-JWT-001` | [web/crux/src/app/pipeline/pipeline.service.ts:459](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/pipeline/pipeline.service.ts#L459) | Unresolved payload or options |
| 18 | `NEST-JWT-001` | [web/crux/src/app/registry/registry.service.ts:184](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/registry.service.ts#L184) | Unresolved payload or options |
| 19 | `NEST-JWT-001` | [web/crux/src/app/token/token.service.ts:38](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/token/token.service.ts#L38) | Unresolved payload or options |
| 20 | `NEST-PASSPORT-001` | [web/crux/src/app/deploy/deploy.jwt.strategy.ts:12](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/deploy/deploy.jwt.strategy.ts#L12) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 21 | `NEST-PASSPORT-001` | [web/crux/src/app/pipeline/pipeline.jwt.strategy.ts:13](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/pipeline/pipeline.jwt.strategy.ts#L13) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 22 | `NEST-PASSPORT-001` | [web/crux/src/app/registry/registry.jwt.strategy.ts:12](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/registry/registry.jwt.strategy.ts#L12) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 23 | `NEST-PASSPORT-001` | [web/crux/src/app/token/jwt.strategy.ts:10](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/token/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 24 | `NEST-PIPE-002` | [web/crux/src/main.ts:114](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/main.ts#L114) | Unproven argument context |
| 25 | `NEST-REFLECTOR-002` | [web/crux/src/app/audit.logger/audit.logger.interceptor.ts:28](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/audit.logger/audit.logger.interceptor.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 26 | `NEST-REFLECTOR-002` | [web/crux/src/app/node/guards/node.team-access.http.guard.ts:22](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/node/guards/node.team-access.http.guard.ts#L22) | Unresolved argument of @nestjs/core#Reflector |
| 27 | `NEST-REFLECTOR-002` | [web/crux/src/app/team/guards/team.guard.ts:24](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/team/guards/team.guard.ts#L24) | Unresolved argument of @nestjs/core#Reflector |
| 28 | `NEST-REFLECTOR-002` | [web/crux/src/app/token/jwt-auth.guard.ts:20](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/token/jwt-auth.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 29 | `NEST-REFLECTOR-002` | [web/crux/src/app/token/jwt-auth.guard.ts:118](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/app/token/jwt-auth.guard.ts#L118) | Unresolved argument of @nestjs/core#Reflector |
| 30 | `NEST-REFLECTOR-002` | [web/crux/src/decorators/audit-logger.decorator.ts:20](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/decorators/audit-logger.decorator.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 31 | `NEST-REFLECTOR-002` | [web/crux/src/guards/team-access.guard.ts:20](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/guards/team-access.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 32 | `NEST-REFLECTOR-002` | [web/crux/src/guards/team-access.guard.ts:21](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/guards/team-access.guard.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 33 | `NEST-REFLECTOR-002` | [web/crux/src/guards/uuid-params.validation.guard.ts:18](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/guards/uuid-params.validation.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 34 | `NEXT-CONFIG-001` | [web/crux-ui/next.config.js:1](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 35 | `NEXT-CONFIG-002` | [web/crux-ui/next.config.js:1](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/next.config.js#L1) | Unresolved configuration field distDir |
| 36 | `NEXT-CONFIG-003` | [web/crux-ui/next.config.js:1](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/next.config.js#L1) | Unresolved configuration field basePath |
| 37 | `NEXT-IMAGE-001` | [web/crux-ui/src/components/projects/versions/images/tag-sort-toggle.tsx:54](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/components/projects/versions/images/tag-sort-toggle.tsx#L54) | Cannot verify next/image#default width, height |
| 38 | `NEXT-IMAGE-001` | [web/crux-ui/src/components/team/team-card.tsx:22](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/components/team/team-card.tsx#L22) | Cannot verify next/image#default width, height |
| 39 | `NEXT-IMAGE-001` | [web/crux-ui/src/elements/dyo-icon.tsx:37](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/elements/dyo-icon.tsx#L37) | Cannot verify next/image#default width, height |
| 40 | `NEXT-IMAGE-001` | [web/crux-ui/src/elements/dyo-img-button.tsx:55](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/elements/dyo-img-button.tsx#L55) | Cannot verify next/image#default width, height |
| 41 | `NEXT-IMAGE-001` | [web/crux-ui/src/elements/dyo-table.tsx:265](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/elements/dyo-table.tsx#L265) | Cannot verify next/image#default width, height |
| 42 | `NEXT-IMAGE-001` | [web/crux-ui/src/pages/\[teamSlug\]/dashboard.tsx:118](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/pages/%5BteamSlug%5D/dashboard.tsx#L118) | Cannot verify next/image#default width, height |
| 43 | `NEXT-LINK-001` | [web/crux-ui/src/components/pipelines/pipeline-card.tsx:56](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/components/pipelines/pipeline-card.tsx#L56) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [web/crux-ui/src/elements/dyo-button.tsx:102](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/elements/dyo-button.tsx#L102) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [web/crux-ui/src/elements/dyo-link.tsx:38](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/elements/dyo-link.tsx#L38) | Cannot verify next/link#default href, as |
| 46 | `NEXT-TARGET-001` | [web/crux-ui/next.config.js:1](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/next.config.js#L1) | Unresolved configuration field target |
| 47 | `NEXT-WORKSPACE-001` | [web/crux-ui/next.config.js:1](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 48 | `NODEMAILER-003` | [web/crux/src/mailer/email.service.ts:22](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/mailer/email.service.ts#L22) | Cannot verify nodemailer#createTransport SES.ses |
| 49 | `NODEMAILER-004` | [web/crux/src/mailer/email.service.ts:22](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/mailer/email.service.ts#L22) | Cannot verify nodemailer#createTransport SES.sesClient |
| 50 | `NODEMAILER-007` | [web/crux/src/mailer/email.service.ts:22](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/mailer/email.service.ts#L22) | Cannot verify nodemailer#createTransport pool |
| 51 | `NODEMAILER-008` | [web/crux/src/mailer/email.service.ts:22](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/mailer/email.service.ts#L22) | Cannot verify nodemailer#createTransport sendmail, streamTransport, jsonTransport, SES |
| 52 | `NODEMAILER-009` | [web/crux/src/mailer/email.service.ts:22](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/mailer/email.service.ts#L22) | Cannot verify nodemailer#createTransport secure |
| 53 | `NODEMAILER-010` | [web/crux/src/mailer/email.service.ts:22](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/mailer/email.service.ts#L22) | Cannot verify nodemailer#createTransport tls |
| 54 | `REACT-022` | [web/crux-ui/src/hooks/use-interval.ts:4](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/hooks/use-interval.ts#L4) | Unresolved argument of react#useEffectEvent |
| 55 | `RXJS-007` | [web/crux/src/services/domain.notification.service.ts:92](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/services/domain.notification.service.ts#L92) | A condition decides whether rxjs#lastValueFrom runs |
| 56 | `YUP-002` | [web/crux-ui/src/validations/compose.ts:32](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/validations/compose.ts#L32) | Unresolved argument of yup#array |
| 57 | `YUP-002` | [web/crux-ui/src/validations/compose.ts:35](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/validations/compose.ts#L35) | Unresolved argument of yup#array |
| 58 | `YUP-004` | [web/crux-ui/src/validations/container.ts:256](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/validations/container.ts#L256) | Cannot verify yup#mixed then, otherwise |
| 59 | `YUP-004` | [web/crux-ui/src/validations/container.ts:375](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/validations/container.ts#L375) | Cannot verify yup#mixed then, otherwise |
| 60 | `YUP-004` | [web/crux-ui/src/validations/container.ts:413](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux-ui/src/validations/container.ts#L413) | Cannot verify yup#mixed then, otherwise |
| 61 | `YUP-004` | [web/crux/src/domain/validation.ts:154](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/domain/validation.ts#L154) | Cannot verify yup#mixed then, otherwise |
| 62 | `YUP-004` | [web/crux/src/domain/validation.ts:264](https://github.com/dyrector-io/dyrectorio/blob/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e/web/crux/src/domain/validation.ts#L264) | Cannot verify yup#mixed then, otherwise |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 166 | 1 | 0 |
| `@nestjs/core` | 12.7.1 | 0 | 58 | 13 | 1 |
| `@nestjs/websockets` | 12.7.1 | 0 | 60 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 10 | 7 | 32 |
| `next` | 16.5.1 | 0 | 7 | 14 | 26 |
| `rxjs` | 7.8.2 | 0 | 41 | 1 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 11 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 9 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 7 | 0 |
| `nodemailer` | 10.6.7 | 0 | 1 | 6 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 4 | 0 |
| `@nestjs/testing` | 12.7.1 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.7.1 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 6.12.0 | 0 | 0 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `playwright` | 1.65.2, 1.66.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **363** | **62** | **61** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 9 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 1 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 11 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 30 | 0 | 0 |
| [`NEST-GUARD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L114-L123) | 0 | 0 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 27 | 0 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 7 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 4 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 9 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 23 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 7 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 7 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 23 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 6 | 23 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 7 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 61 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 91 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 0 | 1 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 3 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 35 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 1 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 2 | 0 | 0 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 2 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 13 |
| [`YUP-004`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Condition.ts#L30-L34) | 0 | 10 | 5 | 6 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 13 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.12.0 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/microservices`, `axios`, `passport`, `pg`, `playwright`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 72 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/js`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@ory/kratos-client`, `@playwright/test`, `@types/express`, `@types/google-protobuf`, `@types/jest`, `@types/js-yaml`, `@types/jsoneditor`, `@types/node`, `@types/openpgp`, `@types/passport-jwt`, `@types/prismjs`, `@types/react`, `@types/react-google-recaptcha`, `@types/semver`, `@types/supertest`, `@types/ws`, `@willsoto/nestjs-prometheus`, `autoprefixer`, `cache-manager`, `class-transformer`, `class-validator`, `clsx`, `dotenv`, `eslint`, `eslint-config-airbnb-extended`, `eslint-config-prettier`, `eslint-plugin-prettier`, `formik`, `google-auth-library`, `google-protobuf`, `handlebars`, `jest`, `js-yaml`, `nestjs-pino`, `next-translate`, `next-translate-plugin`, `openpgp`, `passport-jwt`, `pino-http`, `pino-pretty`, `postcss`, `posthog-js`, `prettier`, `prettier-plugin-organize-imports`, `prisma`, `prismjs`, `prom-client`, `react-datepicker`, `react-google-recaptcha`, `react-hot-toast`, `react-simple-code-editor`, `reflect-metadata`, `rimraf`, `semver`, `sharp`, `swr`, `ts-jest`, `ts-node`, `ts-proto`, `tsconfig-paths`, `typescript`, `uuid`, `ws`, `www-authenticate`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dyrector-io/dyrectorio.git
cd dyrectorio
git checkout 6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
