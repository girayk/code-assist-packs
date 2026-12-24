# runtipi/runtipi

The scan reported 9 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [runtipi/runtipi](https://github.com/runtipi/runtipi) |
| Commit | [`939168f`](https://github.com/runtipi/runtipi/tree/939168fabade072cf5530e807818dde7ea7502ff) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 562 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,650 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 9 | Code Assist found that the code breaks the rule |
| Passed | 1,362 | The code follows the rule |
| Open | 257 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 22 | The rule does not concern this place or the installed version |
| **Total** | **1,650** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [runtipi__runtipi.csv](runtipi__runtipi.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-019`, 4 places

| | |
|---|---|
| Rule | `DRIZZLE-019` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** update() and delete() without a .where() clause mutate every row in the table.

**Fix.** Chain .where(...) to scope the mutation, for example db.delete(users).where(eq(users.id, id)).

<details>
<summary>All 4 places</summary>

- [e2e/helpers/db.ts:15](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/e2e/helpers/db.ts#L15)
- [e2e/helpers/db.ts:16](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/e2e/helpers/db.ts#L16)
- [e2e/helpers/db.ts:17](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/e2e/helpers/db.ts#L17)
- [e2e/helpers/settings.ts:34](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/e2e/helpers/settings.ts#L34)

</details>

### 2. Warning: `PG-006`, 3 places

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 3. Warning: `TQ-QUERY-008`, 2 places

| | |
|---|---|
| Rule | `TQ-QUERY-008` ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377)) |
| Severity | Warning |
| Library | `@tanstack/react-query` 5.108.7 |
| Review | Not reviewed |

**Problem.** @tanstack/react-query#infiniteQueryOptions requires getNextPageParam.

**Fix.** Supply a callback that returns the next page parameter or null or undefined at the end.

<details>
<summary>All 2 places</summary>

- [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:506](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L506)
- [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:1024](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L1024)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 220 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 29 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A configuration value cannot be read | 3 | For example, a function builds the configuration. |
| **Total** | **257** | |

<details>
<summary>All 257 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `I18NEXT-008` | [packages/frontend/src/components/language-selector/language-selector.tsx:33](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/language-selector/language-selector.tsx#L33) | Unresolved callback argument of i18next#default.changeLanguage |
| 2 | `JWT-002` | [packages/backend/src/modules/auth/\_\_tests\_\_/cli-auth.security.test.ts:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/__tests__/cli-auth.security.test.ts#L26) | Unresolved condition argument of jsonwebtoken#default.sign |
| 3 | `JWT-003` | [packages/backend/src/modules/auth/auth.middleware.ts:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/auth.middleware.ts#L78) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-004` | [packages/backend/src/modules/auth/auth.middleware.ts:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/auth.middleware.ts#L78) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-008` | [packages/backend/src/modules/auth/\_\_tests\_\_/cli-auth.security.test.ts:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/__tests__/cli-auth.security.test.ts#L26) | Cannot verify jsonwebtoken#default.sign algorithm |
| 6 | `JWT-009` | [packages/backend/src/modules/auth/auth.middleware.ts:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/auth.middleware.ts#L78) | Cannot verify jsonwebtoken#default.verify algorithms |
| 7 | `JWT-010` | [packages/backend/src/modules/auth/auth.middleware.ts:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/auth.middleware.ts#L78) | Cannot verify jsonwebtoken#default.verify nonce |
| 8 | `JWT-013` | [packages/backend/src/modules/auth/auth.middleware.ts:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/auth.middleware.ts#L78) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 9 | `JWT-014` | [packages/backend/src/modules/auth/auth.middleware.ts:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/auth.middleware.ts#L78) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 10 | `JWT-016` | [packages/backend/src/modules/auth/auth.middleware.ts:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/auth.middleware.ts#L78) | Cannot verify jsonwebtoken#default.verify algorithms |
| 11 | `JWT-017` | [packages/backend/src/modules/auth/auth.middleware.ts:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/auth.middleware.ts#L78) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 12 | `NEST-CIRC-002` | [packages/backend/src/app.module.ts:98](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L98) | Unresolved factory cycle in open module |
| 13 | `NEST-CIRC-003` | [packages/backend/src/app.module.ts:98](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L98) | Unresolved factory cycle in open module |
| 14 | `NEST-DI-002` | [packages/backend/src/main.ts:48](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/main.ts#L48) | Unresolved lookup lifetime |
| 15 | `NEST-DI-003` | [packages/backend/src/main.ts:48](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/main.ts#L48) | Unresolved lookup lifetime |
| 16 | `NEST-DI-006` | [packages/backend/src/app.controller.ts:17](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.controller.ts#L17) | Unresolved registration path declaration:packages/backend/src/app.service.ts#AppService |
| 17 | `NEST-DI-006` | [packages/backend/src/app.controller.ts:18](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.controller.ts#L18) | Unresolved registration path declaration:packages/backend/src/modules/system/instance.service.ts#InstanceService |
| 18 | `NEST-DI-006` | [packages/backend/src/app.controller.ts:19](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.controller.ts#L19) | Unresolved registration path declaration:packages/backend/src/modules/user/user.repository.ts#UserRepository |
| 19 | `NEST-DI-006` | [packages/backend/src/app.controller.ts:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.controller.ts#L20) | Unresolved registration path declaration:packages/backend/src/core/config/configuration.service.ts#ConfigurationService |
| 20 | `NEST-DI-006` | [packages/backend/src/app.controller.ts:21](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.controller.ts#L21) | Unresolved registration path declaration:packages/backend/src/modules/apps/apps.service.ts#AppsService |
| 21 | `NEST-DI-006` | [packages/backend/src/app.controller.ts:22](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.controller.ts#L22) | Unresolved registration path declaration:packages/backend/src/modules/marketplace/marketplace.service.ts#MarketplaceService |
| 22 | `NEST-DI-006` | [packages/backend/src/app.module.ts:101](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L101) | Unresolved registration path declaration:packages/backend/src/core/logger/logger.service.ts#LoggerService |
| 23 | `NEST-DI-006` | [packages/backend/src/app.service.ts:23](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L23) | Unresolved registration path declaration:packages/backend/src/core/cache/cache.service.ts#CacheService |
| 24 | `NEST-DI-006` | [packages/backend/src/app.service.ts:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L24) | Unresolved registration path declaration:packages/backend/src/core/config/configuration.service.ts#ConfigurationService |
| 25 | `NEST-DI-006` | [packages/backend/src/app.service.ts:25](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L25) | Unresolved registration path declaration:packages/backend/src/core/logger/logger.service.ts#LoggerService |
| 26 | `NEST-DI-006` | [packages/backend/src/app.service.ts:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L26) | Unresolved registration path declaration:packages/backend/src/modules/queue/entities/repo-events.ts#RepoEventsQueue |
| 27 | `NEST-DI-006` | [packages/backend/src/app.service.ts:27](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L27) | Unresolved registration path declaration:packages/backend/src/modules/queue/entities/system-events.ts#SystemEventsQueue |
| 28 | `NEST-DI-006` | [packages/backend/src/app.service.ts:28](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L28) | Unresolved registration path declaration:packages/backend/src/core/filesystem/filesystem.service.ts#FilesystemService |
| 29 | `NEST-DI-006` | [packages/backend/src/app.service.ts:29](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L29) | Unresolved registration path declaration:packages/backend/src/modules/app-stores/app-store.service.ts#AppStoreService |
| 30 | `NEST-DI-006` | [packages/backend/src/app.service.ts:30](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L30) | Unresolved registration path declaration:packages/backend/src/modules/marketplace/marketplace.service.ts#MarketplaceService |
| 31 | `NEST-DI-006` | [packages/backend/src/app.service.ts:31](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L31) | Unresolved registration path declaration:packages/backend/src/core/database/database.service.ts#DatabaseService |
| 32 | `NEST-DI-006` | [packages/backend/src/app.service.ts:32](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L32) | Unresolved registration path declaration:packages/backend/src/modules/app-lifecycle/app-lifecycle.service.ts#AppLifecycleService |
| 33 | `NEST-DI-006` | [packages/backend/src/app.service.ts:33](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L33) | Unresolved registration path declaration:packages/backend/src/modules/system/instance.service.ts#InstanceService |
| 34 | `NEST-DI-006` | [packages/backend/src/app.service.ts:34](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L34) | Unresolved registration path declaration:packages/backend/src/core/local-tls/local-tls.service.ts#LocalTlsService |
| 35 | `NEST-DI-006` | [packages/backend/src/app.service.ts:35](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.service.ts#L35) | Unresolved registration path string:DOCKERODE_INSTANCE |
| 36 | `NEST-DI-006` | [packages/backend/src/core/local-tls/local-tls.service.ts:17](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/core/local-tls/local-tls.service.ts#L17) | Unresolved registration path declaration:packages/backend/src/core/config/configuration.service.ts#ConfigurationService |
| 37 | `NEST-DI-006` | [packages/backend/src/core/local-tls/local-tls.service.ts:18](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/core/local-tls/local-tls.service.ts#L18) | Unresolved registration path declaration:packages/backend/src/core/filesystem/filesystem.service.ts#FilesystemService |
| 38 | `NEST-DI-006` | [packages/backend/src/core/local-tls/local-tls.service.ts:19](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/core/local-tls/local-tls.service.ts#L19) | Unresolved registration path declaration:packages/backend/src/core/logger/logger.service.ts#LoggerService |
| 39 | `NEST-GLOBAL-001` | [packages/backend/src/app.module.ts:103](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L103) | Unresolved shared registration |
| 40 | `NEST-GLOBAL-002` | [packages/backend/src/app.module.ts:103](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L103) | Unresolved shared registration |
| 41 | `NEST-GLOBAL-003` | [packages/backend/src/app.module.ts:103](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L103) | Unresolved shared registration |
| 42 | `NEST-INT-001` | [packages/backend/src/modules/backups/backups.controller.ts:94](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/backups/backups.controller.ts#L94) | Unresolved callable member intercept |
| 43 | `NEST-INT-001` | [packages/backend/src/modules/custom-apps/custom-apps.controller.ts:37](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/custom-apps/custom-apps.controller.ts#L37) | Unresolved callable member intercept |
| 44 | `NEST-INT-001` | [packages/backend/src/modules/mcp/mcp-transfers.controller.ts:41](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/mcp/mcp-transfers.controller.ts#L41) | Unresolved callable member intercept |
| 45 | `NEST-INT-001` | [packages/backend/src/modules/mcp/mcp-transfers.controller.ts:51](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/mcp/mcp-transfers.controller.ts#L51) | Unresolved callable member intercept |
| 46 | `NEST-PIPE-002` | [packages/backend/src/main.ts:53](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/main.ts#L53) | Unresolved callable member transform |
| 47 | `NEST-PRV-001` | [packages/backend/src/app.module.ts:94](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L94) | Unresolved registration strategy |
| 48 | `NEST-PRV-001` | [packages/backend/src/app.module.ts:103](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L103) | Unresolved registration strategy |
| 49 | `NEST-STATIC-002` | [packages/backend/src/app.module.ts:80](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/app.module.ts#L80) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 50 | `PG-004` | [packages/backend/src/tests/utils/create-test-database.ts:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L24) | Unresolved condition argument of pg#Client |
| 51 | `PG-004` | [packages/backend/src/tests/utils/create-test-database.ts:25](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L25) | Unresolved condition argument of pg#Client |
| 52 | `PG-004` | [packages/backend/src/tests/utils/create-test-database.ts:45](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L45) | Unresolved condition argument of pg#Client |
| 53 | `PG-008` | [packages/backend/src/tests/utils/create-test-database.ts:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L24) | Cannot verify pg#Client text |
| 54 | `PG-008` | [packages/backend/src/tests/utils/create-test-database.ts:25](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L25) | Cannot verify pg#Client text |
| 55 | `PG-008` | [packages/backend/src/tests/utils/create-test-database.ts:45](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L45) | Cannot verify pg#Client text |
| 56 | `PG-010` | [packages/backend/src/tests/utils/create-test-database.ts:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L24) | Unresolved condition argument of pg#Client |
| 57 | `PG-010` | [packages/backend/src/tests/utils/create-test-database.ts:25](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L25) | Unresolved condition argument of pg#Client |
| 58 | `PG-010` | [packages/backend/src/tests/utils/create-test-database.ts:45](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/tests/utils/create-test-database.ts#L45) | Unresolved condition argument of pg#Client |
| 59 | `REACT-I18NEXT-001` | [packages/frontend/src/components/providers/i18n/i18n-provider.tsx:29](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/providers/i18n/i18n-provider.tsx#L29) | Cannot verify react-i18next#I18nextProvider i18n |
| 60 | `REACT-I18NEXT-001` | [packages/frontend/src/modules/app/pages/app-update-page.test.tsx:153](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.test.tsx#L153) | Cannot verify react-i18next#I18nextProvider i18n |
| 61 | `REACT-I18NEXT-001` | [packages/frontend/src/modules/settings/components/agent-credentials/\_\_tests\_\_/agent-credentials.test.tsx:30](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/agent-credentials/__tests__/agent-credentials.test.tsx#L30) | Cannot verify react-i18next#I18nextProvider i18n |
| 62 | `RHF-010` | [packages/frontend/src/components/multi-service-form/elements/advanced.tsx:81](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/advanced.tsx#L81) | Cannot verify react-hook-form#Controller name |
| 63 | `RHF-010` | [packages/frontend/src/components/multi-service-form/elements/ports.tsx:72](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/ports.tsx#L72) | Cannot verify react-hook-form#Controller name |
| 64 | `RHF-010` | [packages/frontend/src/components/multi-service-form/elements/ports.tsx:82](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/ports.tsx#L82) | Cannot verify react-hook-form#Controller name |
| 65 | `RHF-010` | [packages/frontend/src/components/multi-service-form/elements/volumes.tsx:72](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/volumes.tsx#L72) | Cannot verify react-hook-form#Controller name |
| 66 | `RHF-010` | [packages/frontend/src/components/multi-service-form/elements/volumes.tsx:80](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/volumes.tsx#L80) | Cannot verify react-hook-form#Controller name |
| 67 | `RHF-010` | [packages/frontend/src/components/multi-service-form/elements/volumes.tsx:88](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/volumes.tsx#L88) | Cannot verify react-hook-form#Controller name |
| 68 | `RHF-010` | [packages/frontend/src/modules/app/components/install-form/install-form-field.tsx:47](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/install-form/install-form-field.tsx#L47) | Cannot verify react-hook-form#Controller name |
| 69 | `RHF-010` | [packages/frontend/src/modules/app/components/install-form/install-form-field.tsx:60](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/install-form/install-form-field.tsx#L60) | Cannot verify react-hook-form#Controller name |
| 70 | `RHF-011` | [packages/frontend/src/components/multi-service-form/elements/environment.tsx:21](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/environment.tsx#L21) | Cannot verify react-hook-form#useFieldArray name |
| 71 | `RHF-011` | [packages/frontend/src/components/multi-service-form/elements/ports.tsx:22](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/ports.tsx#L22) | Cannot verify react-hook-form#useFieldArray name |
| 72 | `RHF-011` | [packages/frontend/src/components/multi-service-form/elements/volumes.tsx:22](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/multi-service-form/elements/volumes.tsx#L22) | Cannot verify react-hook-form#useFieldArray name |
| 73 | `SUPERTEST-001` | [packages/backend/src/modules/auth/\_\_tests\_\_/session-revocation.test.ts:77](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/auth/__tests__/session-revocation.test.ts#L77) | Unresolved argument of supertest#default |
| 74 | `TLR-005` | [packages/frontend/src/tests/test-utils.tsx:10](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/tests/test-utils.tsx#L10) | Cannot verify @testing-library/react#render onUncaughtError |
| 75 | `TLR-006` | [packages/frontend/src/tests/test-utils.tsx:12](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/tests/test-utils.tsx#L12) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 76 | `TLR-007` | [packages/frontend/src/tests/test-utils.tsx:10](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/tests/test-utils.tsx#L10) | Cannot verify @testing-library/react#render legacyRoot |
| 77 | `TLR-008` | [packages/frontend/src/tests/test-utils.tsx:12](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/tests/test-utils.tsx#L12) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 78 | `TLR-014` | [packages/frontend/src/tests/test-utils.tsx:10](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/tests/test-utils.tsx#L10) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 79 | `TLR-015` | [packages/frontend/src/tests/test-utils.tsx:12](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/tests/test-utils.tsx#L12) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 80 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:47](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L47) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 81 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L64) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 82 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:109](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L109) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 83 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:126](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L126) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 84 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:143](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L143) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 85 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:314](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L314) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 86 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:331](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L331) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 87 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:348](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L348) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 88 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:379](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L379) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 89 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:396](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L396) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 90 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:413](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L413) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 91 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:458](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L458) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 92 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:506](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L506) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 93 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:532](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L532) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 94 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:577](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L577) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 95 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:594](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L594) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 96 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:639](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L639) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 97 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:838](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L838) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 98 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:855](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L855) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 99 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:872](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L872) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 100 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:889](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L889) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 101 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:906](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L906) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 102 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:1007](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L1007) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 103 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:1024](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L1024) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 104 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:1050](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L1050) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 105 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:1081](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L1081) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 106 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:1101](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L1101) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 107 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:1225](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L1225) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 108 | `TQ-QUERY-006` | [packages/frontend/src/api-client/@tanstack/react-query.gen.ts:1256](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/api-client/%40tanstack/react-query.gen.ts#L1256) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 109 | `TQ-QUERY-006` | [packages/frontend/src/context/app-context.tsx:31](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/app-context.tsx#L31) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 110 | `TQ-QUERY-006` | [packages/frontend/src/context/user-context.tsx:21](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/user-context.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 111 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:40](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 112 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx:33](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 113 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/app-details-page.tsx:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-details-page.tsx#L26) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 114 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:35](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L35) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 115 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:59](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 116 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:54](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L54) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 117 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L64) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 118 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:68](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 119 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/custom-app-details-page.tsx:19](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/custom-app-details-page.tsx#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 120 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 121 | `TQ-QUERY-006` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L24) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 122 | `TQ-QUERY-006` | [packages/frontend/src/modules/dashboard/pages/dashboard.tsx:9](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/dashboard.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 123 | `TQ-QUERY-006` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:81](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L81) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 124 | `TQ-QUERY-006` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:85](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L85) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 125 | `TQ-QUERY-006` | [packages/frontend/src/modules/settings/components/agent-credentials/agent-credentials.tsx:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/agent-credentials/agent-credentials.tsx#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 126 | `TQ-QUERY-006` | [packages/frontend/src/modules/settings/containers/app-stores-container.tsx:11](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/containers/app-stores-container.tsx#L11) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 127 | `TQ-QUERY-012` | [packages/frontend/src/modules/app/components/template-sync-dialog/template-sync-dialog.tsx:25](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/template-sync-dialog/template-sync-dialog.tsx#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 128 | `TQ-QUERY-012` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:59](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 129 | `TQ-QUERY-012` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:54](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 130 | `TQ-QUERY-012` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L64) | Cannot verify @tanstack/react-query#useQuery enabled |
| 131 | `TQ-QUERY-012` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:68](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 132 | `TQ-QUERY-014` | [packages/frontend/src/context/app-context.tsx:31](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/app-context.tsx#L31) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 133 | `TQ-QUERY-014` | [packages/frontend/src/context/user-context.tsx:21](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/user-context.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 134 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:40](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 135 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx:33](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 136 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/app-details-page.tsx:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-details-page.tsx#L26) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 137 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:35](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L35) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 138 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:59](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 139 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:54](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L54) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 140 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L64) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 141 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:68](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L68) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 142 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/custom-app-details-page.tsx:19](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/custom-app-details-page.tsx#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 143 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 144 | `TQ-QUERY-014` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L24) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 145 | `TQ-QUERY-014` | [packages/frontend/src/modules/dashboard/pages/dashboard.tsx:9](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/dashboard.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 146 | `TQ-QUERY-014` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:81](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L81) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 147 | `TQ-QUERY-014` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:85](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L85) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 148 | `TQ-QUERY-014` | [packages/frontend/src/modules/settings/containers/app-stores-container.tsx:11](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/containers/app-stores-container.tsx#L11) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 149 | `TQ-QUERY-015` | [packages/frontend/src/components/debug-panel/debug-panel.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/debug-panel/debug-panel.tsx#L64) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 150 | `TQ-QUERY-015` | [packages/frontend/src/components/debug-panel/debug-panel.tsx:74](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/debug-panel/debug-panel.tsx#L74) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 151 | `TQ-QUERY-015` | [packages/frontend/src/components/debug-panel/debug-panel.tsx:84](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/debug-panel/debug-panel.tsx#L84) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 152 | `TQ-QUERY-015` | [packages/frontend/src/components/debug-panel/debug-panel.tsx:94](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/debug-panel/debug-panel.tsx#L94) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 153 | `TQ-QUERY-015` | [packages/frontend/src/components/debug-panel/debug-panel.tsx:104](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/debug-panel/debug-panel.tsx#L104) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 154 | `TQ-QUERY-015` | [packages/frontend/src/components/debug-panel/debug-panel.tsx:114](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/debug-panel/debug-panel.tsx#L114) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 155 | `TQ-QUERY-015` | [packages/frontend/src/components/debug-panel/debug-panel.tsx:124](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/debug-panel/debug-panel.tsx#L124) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 156 | `TQ-QUERY-015` | [packages/frontend/src/components/header/header.tsx:16](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/header/header.tsx#L16) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 157 | `TQ-QUERY-015` | [packages/frontend/src/components/welcome/welcome.tsx:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/components/welcome/welcome.tsx#L20) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 158 | `TQ-QUERY-015` | [packages/frontend/src/context/app-context.tsx:31](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/app-context.tsx#L31) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 159 | `TQ-QUERY-015` | [packages/frontend/src/context/user-context.tsx:21](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/user-context.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 160 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/batch-actions-dialog/batch-actions-dialog.tsx:82](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/batch-actions-dialog/batch-actions-dialog.tsx#L82) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 161 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/batch-actions-dialog/batch-actions-dialog.tsx:126](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/batch-actions-dialog/batch-actions-dialog.tsx#L126) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 162 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/batch-actions-dialog/batch-actions-dialog.tsx:171](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/batch-actions-dialog/batch-actions-dialog.tsx#L171) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 163 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/batch-actions-dialog/batch-actions-dialog.tsx:185](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/batch-actions-dialog/batch-actions-dialog.tsx#L185) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 164 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/add-link/add-link-dialog.tsx:62](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/add-link/add-link-dialog.tsx#L62) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 165 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/add-link/add-link-dialog.tsx:73](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/add-link/add-link-dialog.tsx#L73) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 166 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/delete-link/delete-link-dialog.tsx:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/delete-link/delete-link-dialog.tsx#L20) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 167 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/install-dialog/install-dialog.tsx:28](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/install-dialog/install-dialog.tsx#L28) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 168 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/reset-dialog/reset-dialog.tsx:22](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/reset-dialog/reset-dialog.tsx#L22) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 169 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/restart-dialog/restart-dialog.tsx:21](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/restart-dialog/restart-dialog.tsx#L21) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 170 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/stop-dialog/stop-dialog.tsx:22](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/stop-dialog/stop-dialog.tsx#L22) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 171 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/uninstall-dialog/uninstall-dialog.tsx:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/uninstall-dialog/uninstall-dialog.tsx#L26) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 172 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/dialogs/update-settings-dialog/update-settings-dialog.tsx:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/dialogs/update-settings-dialog/update-settings-dialog.tsx#L26) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 173 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/install-form/install-form.tsx:81](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/install-form/install-form.tsx#L81) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 174 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/components/update-all-button/update-all-button.tsx:47](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/components/update-all-button/update-all-button.tsx#L47) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 175 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-actions/app-actions.tsx:90](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-actions/app-actions.tsx#L90) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 176 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-actions/app-actions.tsx:100](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-actions/app-actions.tsx#L100) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 177 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-actions/app-actions.tsx:110](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-actions/app-actions.tsx#L110) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 178 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:40](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 179 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:44](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L44) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 180 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:54](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L54) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 181 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L64) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 182 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:74](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L74) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 183 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-details-tabs/app-details-tabs.tsx:57](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-details-tabs/app-details-tabs.tsx#L57) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 184 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx:33](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 185 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx:68](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx#L68) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 186 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx:78](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx#L78) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 187 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx:85](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx#L85) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 188 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/app-details-page.tsx:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-details-page.tsx#L26) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 189 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/app-edit-page.tsx:66](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-edit-page.tsx#L66) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 190 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:35](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L35) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 191 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:59](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 192 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:54](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L54) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 193 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L64) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 194 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:68](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L68) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 195 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:74](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L74) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 196 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/custom-app-create-page.tsx:32](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/custom-app-create-page.tsx#L32) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 197 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/custom-app-details-page.tsx:19](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/custom-app-details-page.tsx#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 198 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/custom-app-details-page.tsx:31](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/custom-app-details-page.tsx#L31) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 199 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 200 | `TQ-QUERY-015` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L24) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 201 | `TQ-QUERY-015` | [packages/frontend/src/modules/auth/pages/login-page.tsx:96](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/auth/pages/login-page.tsx#L96) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 202 | `TQ-QUERY-015` | [packages/frontend/src/modules/auth/pages/login-page.tsx:117](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/auth/pages/login-page.tsx#L117) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 203 | `TQ-QUERY-015` | [packages/frontend/src/modules/auth/pages/register-page.tsx:29](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/auth/pages/register-page.tsx#L29) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 204 | `TQ-QUERY-015` | [packages/frontend/src/modules/dashboard/pages/dashboard.tsx:9](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/dashboard.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 205 | `TQ-QUERY-015` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:81](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L81) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 206 | `TQ-QUERY-015` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:85](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L85) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 207 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/api/\_\_tests\_\_/use-credential-change.test.tsx:27](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/api/__tests__/use-credential-change.test.tsx#L27) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 208 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/add-app-store-dialog/add-app-store-dialog.tsx:30](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/add-app-store-dialog/add-app-store-dialog.tsx#L30) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 209 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/change-password-form/change-password-form.tsx:30](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/change-password-form/change-password-form.tsx#L30) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 210 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/change-username-form/change-username-form.tsx:31](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/change-username-form/change-username-form.tsx#L31) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 211 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/delete-app-store-dialog/delete-app-store-dialog.tsx:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/delete-app-store-dialog/delete-app-store-dialog.tsx#L20) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 212 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/edit-app-store-dialog/edit-app-store-dialog.tsx:32](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/edit-app-store-dialog/edit-app-store-dialog.tsx#L32) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 213 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/otp-form/otp-form.tsx:32](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/otp-form/otp-form.tsx#L32) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 214 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/otp-form/otp-form.tsx:48](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/otp-form/otp-form.tsx#L48) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 215 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/otp-form/otp-form.tsx:63](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/otp-form/otp-form.tsx#L63) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 216 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/components/update-repo-modal/update-repo-modal.tsx:14](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/components/update-repo-modal/update-repo-modal.tsx#L14) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 217 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/containers/app-stores-container.tsx:11](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/containers/app-stores-container.tsx#L11) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 218 | `TQ-QUERY-015` | [packages/frontend/src/modules/settings/containers/user-settings.tsx:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/containers/user-settings.tsx#L24) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 219 | `TQ-QUERY-016` | [packages/frontend/src/context/app-context.tsx:31](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/app-context.tsx#L31) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 220 | `TQ-QUERY-016` | [packages/frontend/src/context/user-context.tsx:21](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/user-context.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 221 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:40](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 222 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx:33](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 223 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/app-details-page.tsx:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-details-page.tsx#L26) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 224 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:35](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L35) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 225 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:59](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 226 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:54](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L54) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 227 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L64) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 228 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:68](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L68) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 229 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/custom-app-details-page.tsx:19](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/custom-app-details-page.tsx#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 230 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 231 | `TQ-QUERY-016` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L24) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 232 | `TQ-QUERY-016` | [packages/frontend/src/modules/dashboard/pages/dashboard.tsx:9](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/dashboard.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 233 | `TQ-QUERY-016` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:81](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L81) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 234 | `TQ-QUERY-016` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:85](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L85) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 235 | `TQ-QUERY-016` | [packages/frontend/src/modules/settings/containers/app-stores-container.tsx:11](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/containers/app-stores-container.tsx#L11) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 236 | `TQ-QUERY-017` | [packages/frontend/src/context/app-context.tsx:31](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/app-context.tsx#L31) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 237 | `TQ-QUERY-017` | [packages/frontend/src/context/user-context.tsx:21](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/context/user-context.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 238 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx:40](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-backups/app-backups.tsx#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 239 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx:33](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/containers/app-user-config/app-user-config.tsx#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 240 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/app-details-page.tsx:26](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-details-page.tsx#L26) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 241 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:35](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L35) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 242 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:59](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 243 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:54](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L54) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 244 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L64) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 245 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:68](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L68) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 246 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/custom-app-details-page.tsx:19](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/custom-app-details-page.tsx#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 247 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:20](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 248 | `TQ-QUERY-017` | [packages/frontend/src/modules/app/pages/my-apps-page.tsx:24](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/my-apps-page.tsx#L24) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 249 | `TQ-QUERY-017` | [packages/frontend/src/modules/dashboard/pages/dashboard.tsx:9](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/dashboard.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 250 | `TQ-QUERY-017` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:81](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L81) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 251 | `TQ-QUERY-017` | [packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx:85](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/dashboard/pages/guest-dashboard.tsx#L85) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 252 | `TQ-QUERY-017` | [packages/frontend/src/modules/settings/containers/app-stores-container.tsx:11](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/settings/containers/app-stores-container.tsx#L11) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 253 | `TQ-QUERY-019` | [packages/frontend/src/modules/app/pages/app-store-page.tsx:59](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-store-page.tsx#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 254 | `TQ-QUERY-019` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:54](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L54) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 255 | `TQ-QUERY-019` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:64](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L64) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 256 | `TQ-QUERY-019` | [packages/frontend/src/modules/app/pages/app-update-page.tsx:68](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/frontend/src/modules/app/pages/app-update-page.tsx#L68) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 257 | `VITEST-001` | [packages/backend/src/modules/app-lifecycle/commands/\_\_tests\_\_/update-app-command.test.ts:121](https://github.com/runtipi/runtipi/blob/939168fabade072cf5530e807818dde7ea7502ff/packages/backend/src/modules/app-lifecycle/commands/__tests__/update-app-command.test.ts#L121) | Unresolved argument of vitest#vi.spyOn |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.7 | 2 | 263 | 177 | 0 |
| `supertest` | 7.3.2 | 0 | 309 | 1 | 0 |
| `vitest` | 5.1.2 | 0 | 281 | 1 | 0 |
| `@nestjs/core` | 12.7.2 | 0 | 92 | 37 | 0 |
| `react-hook-form` | 7.93.0 | 0 | 95 | 11 | 0 |
| `react` | 19.3.1 | 0 | 91 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 87 | 3 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 39 | 6 | 8 |
| `drizzle-orm` | 0.45.4 | 4 | 26 | 0 | 0 |
| `@nestjs/testing` | 12.7.2 | 0 | 29 | 0 | 0 |
| `pg` | 8.23.1 | 3 | 14 | 9 | 1 |
| `jsonwebtoken` | 9.0.3 | 0 | 6 | 10 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 12 | 0 | 0 |
| `react-router` | 7.18.7 | 0 | 0 | 0 | 12 |
| `@nestjs/throttler` | 6.8.0 | 0 | 6 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 6 | 0 | 0 |
| `i18next` | 27.2.13 | 0 | 4 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/terminus` | 12.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **9** | **1,362** | **257** | **22** |

<details>
<summary>Results by rule (125 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 4 | 0 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 6 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 1 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 2 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 23 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 23 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 58 | 0 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 1 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 2 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 29 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 3 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 3 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 3 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 3 | 0 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 3 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 1 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 3 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 12 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 23 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 40 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 3 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 3 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 84 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 0 | 12 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 25 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 3 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 10 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 10 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 10 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 10 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 10 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 17 | 8 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 0 | 3 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 61 | 1 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 182 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 61 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 5 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 7 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 7 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 1 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 7 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1 | 1 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 2 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 2 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 2 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 2 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 2 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 65 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 29 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 47 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 2 | 1 | 0 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 3 | 5 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 17 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 70 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 17 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 17 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 4 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 104 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 96 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 4 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 51 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 26 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react-router` 7.18.7 (rules cover 8.x).
- **No matching code.** The rules for `@nestjs/config`, `cookie-parser`, `react-dom`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 137 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@changesets/cli`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-yaml`, `@codemirror/merge`, `@faker-js/faker`, `@hey-api/client-fetch`, `@hey-api/openapi-ts`, `@hookform/resolvers`, `@modelcontextprotocol/client`, `@modelcontextprotocol/node`, `@modelcontextprotocol/server`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@otplib/core`, `@otplib/v12-adapter`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-checkbox`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@react-router/dev`, `@react-router/node`, `@sentry/cli`, `@sentry/core`, `@sentry/nestjs`, `@sentry/react`, `@sentry/vite-plugin`, `@stepperize/core`, `@swc/cli`, `@swc/core`, `@tabler/core`, `@tabler/icons-react`, `@tanstack/react-query-devtools`, `@testing-library/dom`, `@testing-library/jest-dom`, `@total-typescript/shoehorn`, `@types/bun`, `@types/cookie-parser`, `@types/dockerode`, `@types/dompurify`, `@types/express`, `@types/js-cookie`, `@types/jsonwebtoken`, `@types/lodash.clonedeep`, `@types/node`, `@types/pg`, `@types/psl`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/supertest`, `@types/validator`, `@types/web-push`, `@uidotdev/usehooks`, `@uiw/codemirror-theme-copilot`, `@uiw/react-codemirror`, `@vercel/ncc`, `@vitest/coverage-v8`, `ajv`, `ansi-to-html`, `argon2`, `arktype`, `better-ajv-errors`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `cron-parser`, `deepmerge`, `dockerode`, `dompurify`, `dotenv`, `drizzle-kit`, `effect`, `framer-motion`, `globals`, `i18next-browser-languagedetector`, `i18next-fs-backend`, `i18next-http-backend`, `immer`, `isbot`, `isomorphic-git`, `js-cookie`, `jsdom`, `lefthook`, `let-it-go`, `lightningcss`, `lodash.clonedeep`, `memfs`, `minisearch`, `motion`, `msw`, `nestjs-arktype`, `octokit`, `oxlint`, `psl`, `qrcode.react`, `rabbitmq-client`, `react-error-boundary`, `react-hot-toast`, `react-markdown`, `react-timezone-select`, `react-tooltip`, `reflect-metadata`, `rehype-raw`, `rehype-sanitize`, `remark-breaks`, `remark-gfm`, `semver`, `slugify`, `source-map-support`, `swagger-ui-dist`, `systeminformation`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsx`, `turbo`, `typescript`, `unplugin-swc`, `validator`, `vite-tsconfig-paths`, `vitest-mock-extended`, `wait-for-expect`, `web-push`, `winston`, `yaml`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/runtipi/runtipi.git
cd runtipi
git checkout 939168fabade072cf5530e807818dde7ea7502ff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
