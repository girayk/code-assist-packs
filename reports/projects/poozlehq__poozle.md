# poozlehq/poozle

The scan reported no problems. 39 of the 1,676 checks stayed open.

| | |
|---|---|
| Project | [poozlehq/poozle](https://github.com/poozlehq/poozle) |
| Commit | [`d288b14`](https://github.com/poozlehq/poozle/tree/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 509 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,676 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 161 | The code follows the rule |
| Open | 39 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,476 | The rule does not concern this place or the installed version |
| **Total** | **1,676** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [poozlehq__poozle.csv](poozlehq__poozle.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 39 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **39** | |

<details>
<summary>All 39 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [engine-idk/src/utils/proxy\_path.ts:25](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-idk/src/utils/proxy_path.ts#L25) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-005` | [integrations/calendar/google\_calendar/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/calendar/google_calendar/src/proxy.ts#L23) | Cannot verify axios#default baseUrl, withXsrfToken |
| 3 | `AXIOS-005` | [integrations/documentation/confluence/src/proxy.ts:24](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/documentation/confluence/src/proxy.ts#L24) | Cannot verify axios#default baseUrl, withXsrfToken |
| 4 | `AXIOS-005` | [integrations/documentation/notion/src/proxy.ts:24](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/documentation/notion/src/proxy.ts#L24) | Cannot verify axios#default baseUrl, withXsrfToken |
| 5 | `AXIOS-005` | [integrations/mail/gmail/src/models/message/messages.path.ts:50](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/message/messages.path.ts#L50) | Cannot verify axios#default baseUrl, withXsrfToken |
| 6 | `AXIOS-005` | [integrations/mail/gmail/src/models/thread/threads.path.ts:52](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/thread/threads.path.ts#L52) | Cannot verify axios#default baseUrl, withXsrfToken |
| 7 | `AXIOS-005` | [integrations/mail/gmail/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/proxy.ts#L23) | Cannot verify axios#default baseUrl, withXsrfToken |
| 8 | `AXIOS-005` | [integrations/payments/stripe/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/payments/stripe/src/proxy.ts#L23) | Cannot verify axios#default baseUrl, withXsrfToken |
| 9 | `AXIOS-005` | [integrations/ticketing/github/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/ticketing/github/src/proxy.ts#L23) | Cannot verify axios#default baseUrl, withXsrfToken |
| 10 | `AXIOS-005` | [integrations/ticketing/jira/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/ticketing/jira/src/proxy.ts#L23) | Cannot verify axios#default baseUrl, withXsrfToken |
| 11 | `AXIOS-006` | [integrations/mail/gmail/src/models/message/messages.path.ts:74](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/message/messages.path.ts#L74) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 12 | `AXIOS-007` | [engine-server/prisma/seeds/user.ts:59](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-server/prisma/seeds/user.ts#L59) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 13 | `AXIOS-007` | [engine-server/prisma/seeds/user.ts:82](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-server/prisma/seeds/user.ts#L82) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 14 | `AXIOS-008` | [engine-idk/src/utils/proxy\_path.ts:25](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-idk/src/utils/proxy_path.ts#L25) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 15 | `AXIOS-008` | [integrations/calendar/google\_calendar/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/calendar/google_calendar/src/proxy.ts#L23) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 16 | `AXIOS-008` | [integrations/documentation/confluence/src/proxy.ts:24](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/documentation/confluence/src/proxy.ts#L24) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 17 | `AXIOS-008` | [integrations/documentation/notion/src/proxy.ts:24](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/documentation/notion/src/proxy.ts#L24) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 18 | `AXIOS-008` | [integrations/mail/gmail/src/models/message/messages.path.ts:50](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/message/messages.path.ts#L50) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 19 | `AXIOS-008` | [integrations/mail/gmail/src/models/thread/threads.path.ts:52](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/thread/threads.path.ts#L52) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 20 | `AXIOS-008` | [integrations/mail/gmail/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/proxy.ts#L23) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 21 | `AXIOS-008` | [integrations/payments/stripe/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/payments/stripe/src/proxy.ts#L23) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 22 | `AXIOS-008` | [integrations/ticketing/github/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/ticketing/github/src/proxy.ts#L23) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 23 | `AXIOS-008` | [integrations/ticketing/jira/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/ticketing/jira/src/proxy.ts#L23) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 24 | `AXIOS-009` | [integrations/mail/gmail/src/models/message/messages.path.ts:74](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/message/messages.path.ts#L74) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 25 | `AXIOS-010` | [engine-server/prisma/seeds/user.ts:59](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-server/prisma/seeds/user.ts#L59) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 26 | `AXIOS-010` | [engine-server/prisma/seeds/user.ts:82](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-server/prisma/seeds/user.ts#L82) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 27 | `AXIOS-011` | [engine-idk/src/utils/proxy\_path.ts:25](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-idk/src/utils/proxy_path.ts#L25) | Cannot verify axios#default validateStatus |
| 28 | `AXIOS-011` | [integrations/calendar/google\_calendar/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/calendar/google_calendar/src/proxy.ts#L23) | Cannot verify axios#default validateStatus |
| 29 | `AXIOS-011` | [integrations/documentation/confluence/src/proxy.ts:24](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/documentation/confluence/src/proxy.ts#L24) | Cannot verify axios#default validateStatus |
| 30 | `AXIOS-011` | [integrations/documentation/notion/src/proxy.ts:24](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/documentation/notion/src/proxy.ts#L24) | Cannot verify axios#default validateStatus |
| 31 | `AXIOS-011` | [integrations/mail/gmail/src/models/message/messages.path.ts:50](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/message/messages.path.ts#L50) | Cannot verify axios#default validateStatus |
| 32 | `AXIOS-011` | [integrations/mail/gmail/src/models/thread/threads.path.ts:52](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/thread/threads.path.ts#L52) | Cannot verify axios#default validateStatus |
| 33 | `AXIOS-011` | [integrations/mail/gmail/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/proxy.ts#L23) | Cannot verify axios#default validateStatus |
| 34 | `AXIOS-011` | [integrations/payments/stripe/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/payments/stripe/src/proxy.ts#L23) | Cannot verify axios#default validateStatus |
| 35 | `AXIOS-011` | [integrations/ticketing/github/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/ticketing/github/src/proxy.ts#L23) | Cannot verify axios#default validateStatus |
| 36 | `AXIOS-011` | [integrations/ticketing/jira/src/proxy.ts:23](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/ticketing/jira/src/proxy.ts#L23) | Cannot verify axios#default validateStatus |
| 37 | `AXIOS-012` | [integrations/mail/gmail/src/models/message/messages.path.ts:74](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/integrations/mail/gmail/src/models/message/messages.path.ts#L74) | Cannot verify axios#default.get validateStatus |
| 38 | `AXIOS-013` | [engine-server/prisma/seeds/user.ts:59](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-server/prisma/seeds/user.ts#L59) | Cannot verify axios#default.post validateStatus |
| 39 | `AXIOS-013` | [engine-server/prisma/seeds/user.ts:82](https://github.com/poozlehq/poozle/blob/d288b14c5cfd2a626a6aa981771dcc9895a5dbe8/engine-server/prisma/seeds/user.ts#L82) | Cannot verify axios#default.post validateStatus |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 13.1.1 | 0 | 0 | 0 | 832 |
| `@nestjs/core` | 9.2.1 | 0 | 0 | 0 | 532 |
| `axios` | 1.3.2, 1.4.0 | 0 | 161 | 39 | 72 |
| `react` | 18.2.0 | 0 | 0 | 0 | 17 |
| `@prisma/client` | 4.15.0 | 0 | 0 | 0 | 14 |
| `date-fns` | 2.29.3, 2.30.0 | 0 | 0 | 0 | 4 |
| `@nestjs/config` | 2.2.0 | 0 | 0 | 0 | 3 |
| `@nestjs/cli` | 9.1.8 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 6.3.0 | 0 | 0 | 0 | 1 |
| `@nestjs/axios` | 2.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 10.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 9.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 9.2.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.6 | 0 | 0 | 0 | 0 |
| `passport` | 0.6.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.11.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.0 | 0 | 0 | 0 | 0 |
| `supertest` | 6.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **161** | **39** | **1,476** |

<details>
<summary>Results by rule (71 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 29 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 42 | 10 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 19 | 2 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 42 | 10 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 1 | 4 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 19 | 2 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 10 | 42 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 7 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 19 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 0 | 4 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 21 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 43 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 43 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 12 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 12 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 12 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 31 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 56 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 56 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 56 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 56 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 56 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 32 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 21 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 8 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 12 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 367 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 367 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 15 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 15 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 5 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 15 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 0 | 0 | 1 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 4 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 0 | 15 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 0 | 0 | 1 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 16 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 6 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 2.0.0 (rules cover 12.x), `@nestjs/cli` 9.1.8 (rules cover 12.x), `@nestjs/config` 2.2.0 (rules cover 12.x), `@nestjs/core` 9.2.1 (rules cover 12.x), `@nestjs/jwt` 10.0.1 (rules cover 12.x), `@nestjs/passport` 9.0.0 (rules cover 12.x), `@nestjs/swagger` 6.3.0 (rules cover 12.x), `@nestjs/testing` 9.2.1 (rules cover 12.x), `@prisma/client` 4.15.0 (rules cover 7.x), `date-fns` 2.29.3, 2.30.0 (rules cover 4.x), `next` 13.1.1 (rules cover 16.x), `passport` 0.6.0 (rules cover 0.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `supertest` 6.2.4 (rules cover 7.x).
- **No matching code.** The rules for `cookie-parser`, `pg`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 107 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/preset-typescript`, `@devoxa/prisma-relay-cursor-connection`, `@emotion/react`, `@emotion/server`, `@mantine/core`, `@mantine/dates`, `@mantine/form`, `@mantine/hooks`, `@mantine/modals`, `@mantine/next`, `@mantine/notifications`, `@mantine/prism`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@paciolan/remote-module-loader`, `@poozle/engine-edk`, `@rollup/plugin-babel`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@tabler/icons-react`, `@temporalio/activity`, `@temporalio/client`, `@temporalio/worker`, `@temporalio/workflow`, `@types/bcrypt`, `@types/chance`, `@types/cookie-parser`, `@types/cookies`, `@types/express`, `@types/jest`, `@types/js-yaml`, `@types/knex`, `@types/node`, `@types/passport-jwt`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/readline-sync`, `@types/simple-oauth2`, `@types/superagent`, `@types/supertest`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vegardit/prisma-generator-nestjs-dto`, `bcrypt`, `capital-case`, `chance`, `change-case`, `chartjs-adapter-date-fns`, `class-transformer`, `class-validator`, `classnames`, `cookies`, `dayjs`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-notice`, `eslint-plugin-prettier`, `eslint-plugin-unused-imports`, `handlebars`, `http-proxy`, `http-proxy-middleware`, `jest`, `js-yaml`, `json-schema-to-typescript`, `knex`, `nestjs-prisma`, `next-http-proxy-middleware`, `nodemon`, `normalize-object`, `passport-jwt`, `plop`, `prettier`, `prisma`, `prisma-dbml-generator`, `qs`, `react-chartjs-2`, `react-query`, `readline-sync`, `reflect-metadata`, `rimraf`, `rollup`, `rollup-plugin-dts`, `rollup-plugin-terser`, `rollup-plugin-typescript2`, `sass`, `set-value`, `simple-oauth2`, `superagent`, `supertokens-auth-react`, `supertokens-node`, `supertokens-web-js`, `ts-jest`, `ts-loader`, `ts-morph`, `ts-node`, `tsconfig-paths`, `typescript`, `unique-names-generator`, `uuid`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/poozlehq/poozle.git
cd poozle
git checkout d288b14c5cfd2a626a6aa981771dcc9895a5dbe8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
