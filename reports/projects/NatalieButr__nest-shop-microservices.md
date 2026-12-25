# NatalieButr/nest-shop-microservices

The scan reported 11 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [NatalieButr/nest-shop-microservices](https://github.com/NatalieButr/nest-shop-microservices), "Mini e-commerce backend built with NestJS microservices, RabbitMQ and PostgreSQL" |
| Commit | [`17e0126`](https://github.com/NatalieButr/nest-shop-microservices/tree/17e01268249d9dbe895ec86fad8d293af79fe42c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 283 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 197 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 11 | Code Assist found that the code breaks the rule |
| Passed | 38 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 139 | The rule does not concern this place or the installed version |
| **Total** | **197** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [NatalieButr__nest-shop-microservices.csv](NatalieButr__nest-shop-microservices.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 11 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 10, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 11 places</summary>

- [web/src/app/api/api.ts:4](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/api.ts#L4)
- [web/src/app/api/fn/auth/auth-login.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/auth/auth-login.ts#L3)
- [web/src/app/api/fn/auth/auth-logout.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/auth/auth-logout.ts#L3)
- [web/src/app/api/fn/auth/auth-refresh.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/auth/auth-refresh.ts#L3)
- [web/src/app/api/fn/auth/auth-register.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/auth/auth-register.ts#L3)
- [web/src/app/api/fn/health/health-check.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/health/health-check.ts#L3)
- [web/src/app/api/fn/orders/orders-create.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/orders/orders-create.ts#L3)
- [web/src/app/api/fn/orders/orders-find-all.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/orders/orders-find-all.ts#L3)
- [web/src/app/api/fn/orders/orders-find-one.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/orders/orders-find-one.ts#L3)
- [web/src/app/api/fn/products/products-find-all.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/products/products-find-all.ts#L3)
- [web/src/app/api/fn/users/users-me.ts:3](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/api/fn/users/users-me.ts#L3)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NODEMAILER-002` | [apps/notifications/src/mail/mailer.service.ts:23](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/apps/notifications/src/mail/mailer.service.ts#L23) | A condition decides whether nodemailer#createTransport runs |
| 2 | `NODEMAILER-003` | [apps/notifications/src/mail/mailer.service.ts:23](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/apps/notifications/src/mail/mailer.service.ts#L23) | A condition decides whether nodemailer#createTransport runs |
| 3 | `NODEMAILER-004` | [apps/notifications/src/mail/mailer.service.ts:23](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/apps/notifications/src/mail/mailer.service.ts#L23) | A condition decides whether nodemailer#createTransport runs |
| 4 | `NODEMAILER-007` | [apps/notifications/src/mail/mailer.service.ts:23](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/apps/notifications/src/mail/mailer.service.ts#L23) | A condition decides whether nodemailer#createTransport runs |
| 5 | `NODEMAILER-008` | [apps/notifications/src/mail/mailer.service.ts:23](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/apps/notifications/src/mail/mailer.service.ts#L23) | A condition decides whether nodemailer#createTransport runs |
| 6 | `NODEMAILER-009` | [apps/notifications/src/mail/mailer.service.ts:23](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/apps/notifications/src/mail/mailer.service.ts#L23) | A condition decides whether nodemailer#createTransport runs |
| 7 | `NODEMAILER-010` | [apps/notifications/src/mail/mailer.service.ts:23](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/apps/notifications/src/mail/mailer.service.ts#L23) | A condition decides whether nodemailer#createTransport runs |
| 8 | `RXJS-008` | [web/src/app/core/auth/interceptors/session-expired.interceptor.ts:23](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/core/auth/interceptors/session-expired.interceptor.ts#L23) | A condition decides whether rxjs#throwError runs |
| 9 | `RXJS-008` | [web/src/app/core/auth/interceptors/session-expired.interceptor.ts:30](https://github.com/NatalieButr/nest-shop-microservices/blob/17e01268249d9dbe895ec86fad8d293af79fe42c/web/src/app/core/auth/interceptors/session-expired.interceptor.ts#L30) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.14 | 0 | 0 | 0 | 64 |
| `rxjs` | 7.8.2 | 11 | 17 | 2 | 0 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 24 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 17 |
| `@nestjs/typeorm` | 11.0.3 | 0 | 0 | 0 | 15 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 11 |
| `nodemailer` | 10.6.7 | 0 | 1 | 7 | 0 |
| `@nestjs/testing` | 11.2.14 | 0 | 0 | 0 | 3 |
| `@nestjs/throttler` | 6.8.0 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 11.4.8 | 0 | 0 | 0 | 2 |
| `@nestjs/axios` | 4.0.1 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/terminus` | 11.1.1 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 11.2.14 | 0 | 0 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **11** | **38** | **9** | **139** |

<details>
<summary>Results by rule (70 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 8 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 8 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 8 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 5 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 11 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 11 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 2 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 4 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 5 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 3 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 5 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 5 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 0 | 0 | 1 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 0 | 4 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 8 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 2 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 7 | 2 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 11 | 0 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 2 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 5 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 0 | 2 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 4.0.1 (rules cover 12.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.2.14 (rules cover 12.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/microservices` 11.2.14 (rules cover 12.x), `@nestjs/swagger` 11.4.8 (rules cover 12.x), `@nestjs/terminus` 11.1.1 (rules cover 12.x), `@nestjs/testing` 11.2.14 (rules cover 12.x), `@nestjs/typeorm` 11.0.3 (rules cover 12.x), `typeorm` 0.3.31 (rules cover 1.x).
- **No matching code.** The rules for `axios`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/router`, `@eslint/js`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, `@fontsource-variable/space-grotesk`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@types/amqplib`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemailer`, `amqp-connection-manager`, `amqplib`, `angular-eslint`, `bcryptjs`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `globals`, `jest`, `jsdom`, `ng-openapi-gen`, `prettier`, `reflect-metadata`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NatalieButr/nest-shop-microservices.git
cd nest-shop-microservices
git checkout 17e01268249d9dbe895ec86fad8d293af79fe42c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
