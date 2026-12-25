# awizai/nestjs-saas-start

The scan reported no problems. 36 of the 770 checks stayed open.

| | |
|---|---|
| Project | [awizai/nestjs-saas-start](https://github.com/awizai/nestjs-saas-start), "NestJS SaaS starter with best practices using Fastify, MikroORM, PostgreSQL, and Node/pnpm" |
| Commit | [`918ff38`](https://github.com/awizai/nestjs-saas-start/tree/918ff382406536f16dc4f6a566a5cb961ec82694) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 702 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 770 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 655 | The code follows the rule |
| Open | 36 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 79 | The rule does not concern this place or the installed version |
| **Total** | **770** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [awizai__nestjs-saas-start.csv](awizai__nestjs-saas-start.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 33 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **36** | |

<details>
<summary>All 36 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-012` | [scripts/es-bootstrap-subscriptions.ts:40](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/scripts/es-bootstrap-subscriptions.ts#L40) | A condition decides whether @mikro-orm/postgresql#MikroORM.init runs |
| 2 | `MIKRO-012` | [scripts/es-bootstrap-subscriptions.ts:43](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/scripts/es-bootstrap-subscriptions.ts#L43) | A condition decides whether @mikro-orm/postgresql#MikroORM.init runs |
| 3 | `NEST-ASYNC-CONTEXT-001` | [libs/core/src/tenant-isolation/tenant-isolation.middleware.ts:102](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/libs/core/src/tenant-isolation/tenant-isolation.middleware.ts#L102) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 4 | `NEST-ASYNC-CONTEXT-001` | [libs/core/src/tenant-isolation/tenant-isolation.service.ts:79](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/libs/core/src/tenant-isolation/tenant-isolation.service.ts#L79) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 5 | `NEST-REFLECTOR-001` | [libs/core/src/authorization/authorization.guard.ts:59](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/libs/core/src/authorization/authorization.guard.ts#L59) | Unresolved argument of @nestjs/core#Reflector |
| 6 | `NEST-REFLECTOR-001` | [libs/core/src/modules/subscriptions/quota/quota.guard.ts:48](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/libs/core/src/modules/subscriptions/quota/quota.guard.ts#L48) | Unresolved argument of @nestjs/core#Reflector |
| 7 | `NEST-REFLECTOR-001` | [libs/core/src/tenant-isolation/tenant-isolation.guard.ts:56](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/libs/core/src/tenant-isolation/tenant-isolation.guard.ts#L56) | Unresolved argument of @nestjs/core#Reflector |
| 8 | `NEST-REFLECTOR-001` | [libs/core/src/tenant-isolation/tenant-isolation.guard.ts:57](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/libs/core/src/tenant-isolation/tenant-isolation.guard.ts#L57) | Unresolved argument of @nestjs/core#Reflector |
| 9 | `TQ-ROUTER-004` | [apps/odoo-rpc-web/src/main.tsx:12](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/odoo-rpc-web/src/main.tsx#L12) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 10 | `TQ-ROUTER-004` | [apps/web/src/main.tsx:14](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/main.tsx#L14) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 11 | `TQ-ROUTER-004` | [apps/web/src/routes/\_\_root.test.tsx:47](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/__root.test.tsx#L47) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 12 | `TQ-ROUTER-004` | [apps/web/src/routes/\_\_root.test.tsx:60](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/__root.test.tsx#L60) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 13 | `TQ-ROUTER-004` | [apps/web/src/routes/index.bootstrap.test.tsx:66](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/index.bootstrap.test.tsx#L66) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 14 | `TQ-ROUTER-004` | [apps/web/src/routes/invitations.test.tsx:29](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/invitations.test.tsx#L29) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 15 | `TQ-ROUTER-004` | [apps/web/src/routes/login-redirect.test.tsx:29](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/login-redirect.test.tsx#L29) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 16 | `TQ-ROUTER-004` | [apps/web/src/routes/login.test.tsx:15](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/login.test.tsx#L15) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 17 | `TQ-ROUTER-004` | [apps/web/src/routes/register.test.tsx:14](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/register.test.tsx#L14) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 18 | `TQ-ROUTER-004` | [apps/web/src/routes/settings.account.test.tsx:29](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/settings.account.test.tsx#L29) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 19 | `TQ-ROUTER-004` | [apps/web/src/routes/settings.invitations.test.tsx:35](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/settings.invitations.test.tsx#L35) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 20 | `TQ-ROUTER-004` | [apps/web/src/routes/settings.roles.nesting.test.tsx:44](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/settings.roles.nesting.test.tsx#L44) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 21 | `TQ-ROUTER-004` | [apps/web/src/testing/organization-admin-guide.test.tsx:42](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/testing/organization-admin-guide.test.tsx#L42) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 22 | `TQ-ROUTER-005` | [apps/odoo-rpc-web/src/main.tsx:26](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/odoo-rpc-web/src/main.tsx#L26) | Cannot verify @tanstack/react-router#RouterProvider router |
| 23 | `TQ-ROUTER-005` | [apps/web/src/main.tsx:34](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/main.tsx#L34) | Cannot verify @tanstack/react-router#RouterProvider router |
| 24 | `TQ-ROUTER-005` | [apps/web/src/routes/\_\_root.test.tsx:53](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/__root.test.tsx#L53) | Cannot verify @tanstack/react-router#RouterProvider router |
| 25 | `TQ-ROUTER-005` | [apps/web/src/routes/\_\_root.test.tsx:66](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/__root.test.tsx#L66) | Cannot verify @tanstack/react-router#RouterProvider router |
| 26 | `TQ-ROUTER-005` | [apps/web/src/routes/index.bootstrap.test.tsx:72](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/index.bootstrap.test.tsx#L72) | Cannot verify @tanstack/react-router#RouterProvider router |
| 27 | `TQ-ROUTER-005` | [apps/web/src/routes/invitations.test.tsx:35](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/invitations.test.tsx#L35) | Cannot verify @tanstack/react-router#RouterProvider router |
| 28 | `TQ-ROUTER-005` | [apps/web/src/routes/login-redirect.test.tsx:35](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/login-redirect.test.tsx#L35) | Cannot verify @tanstack/react-router#RouterProvider router |
| 29 | `TQ-ROUTER-005` | [apps/web/src/routes/login.test.tsx:21](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/login.test.tsx#L21) | Cannot verify @tanstack/react-router#RouterProvider router |
| 30 | `TQ-ROUTER-005` | [apps/web/src/routes/register.test.tsx:20](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/register.test.tsx#L20) | Cannot verify @tanstack/react-router#RouterProvider router |
| 31 | `TQ-ROUTER-005` | [apps/web/src/routes/settings.account.test.tsx:35](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/settings.account.test.tsx#L35) | Cannot verify @tanstack/react-router#RouterProvider router |
| 32 | `TQ-ROUTER-005` | [apps/web/src/routes/settings.invitations.test.tsx:41](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/settings.invitations.test.tsx#L41) | Cannot verify @tanstack/react-router#RouterProvider router |
| 33 | `TQ-ROUTER-005` | [apps/web/src/routes/settings.roles.nesting.test.tsx:50](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/routes/settings.roles.nesting.test.tsx#L50) | Cannot verify @tanstack/react-router#RouterProvider router |
| 34 | `TQ-ROUTER-005` | [apps/web/src/testing/organization-admin-guide.test.tsx:48](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/testing/organization-admin-guide.test.tsx#L48) | Cannot verify @tanstack/react-router#RouterProvider router |
| 35 | `TQ-ROUTER-008` | [apps/web/src/lib/session.ts:39](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/apps/web/src/lib/session.ts#L39) | A condition decides whether @tanstack/react-router#redirect runs |
| 36 | `ZOD-027` | [libs/contracts/src/strict.ts:26](https://github.com/awizai/nestjs-saas-start/blob/918ff382406536f16dc4f6a566a5cb961ec82694/libs/contracts/src/strict.ts#L26) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 311 | 1 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 231 | 0 | 77 |
| `@tanstack/react-router` | 1.170.45 | 0 | 64 | 27 | 0 |
| `react` | 19.3.1 | 0 | 15 | 0 | 0 |
| `@nestjs/core` | 12.1.3 | 0 | 6 | 6 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 10 | 0 | 2 |
| `@nestjs/cqrs` | 12.1.0 | 0 | 6 | 0 | 0 |
| `@mikro-orm/core` | 7.2.5 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1150.0 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.1.3 | 0 | 1 | 0 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 1 | 0 | 0 |
| `nodemailer` | 10.1.0 | 0 | 1 | 0 | 0 |
| `playwright` | 1.64.1 | 0 | 1 | 0 | 0 |
| `stripe` | 23.0.0 | 0 | 1 | 0 | 0 |
| `vitest` | 5.0.4 | 0 | 1 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.5 | 0 | 0 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `better-auth` | 1.7.7 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.7 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **655** | **36** | **79** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 2 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 5 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 6 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 77 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 77 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 77 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 77 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 13 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 13 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 13 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 13 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 22 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 13 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 9 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 53 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 32 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 23 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 189 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@mikro-orm/postgresql`, `@nestjs/config`, `@nestjs/platform-fastify`, `@nestjs/terminus`, `better-auth`, `fastify`, `pino`, `rxjs`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/throttler`, so their rules did not run.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@better-auth/test-utils`, `@biomejs/biome`, `@casl/ability`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fastify/compress`, `@fastify/cors`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/static`, `@mikro-orm/migrations`, `@modelcontextprotocol/sdk`, `@nestjs/common`, `@nestjs/schematics`, `@orpc/client`, `@orpc/contract`, `@orpc/nest`, `@orpc/openapi`, `@orpc/server`, `@orpc/zod`, `@playwright/test`, `@swc/cli`, `@swc/core`, `@tailwindcss/vite`, `@tanstack/router-plugin`, `@testcontainers/postgresql`, `@types/ali-oss`, `@types/js-yaml`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/uuid`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `ali-oss`, `bcryptjs`, `cos-nodejs-sdk-v5`, `dotenv`, `fallow`, `husky`, `js-yaml`, `jsdom`, `mjml`, `nestjs-i18n`, `pino-pretty`, `reflect-metadata`, `rimraf`, `testcontainers`, `tinyglobby`, `typedoc`, `typedoc-rhineai-theme`, `typescript`, `unplugin-swc`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/awizai/nestjs-saas-start.git
cd nestjs-saas-start
git checkout 918ff382406536f16dc4f6a566a5cb961ec82694
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
