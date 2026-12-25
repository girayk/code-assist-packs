# Sammuelsantoos/ecommerce-fullstack

The scan reported no problems. 21 of the 624 checks stayed open.

| | |
|---|---|
| Project | [Sammuelsantoos/ecommerce-fullstack](https://github.com/Sammuelsantoos/ecommerce-fullstack) |
| Commit | [`8085a23`](https://github.com/Sammuelsantoos/ecommerce-fullstack/tree/8085a23b0af7d60b04931c4113f6fbd9792efe48) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 77 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 624 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 412 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 191 | The rule does not concern this place or the installed version |
| **Total** | **624** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sammuelsantoos__ecommerce-fullstack.csv](Sammuelsantoos__ecommerce-fullstack.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [backend/src/auth/auth.service.ts:16](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.service.ts#L16) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [backend/src/auth/strategies/jwt.strategy.ts:14](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/strategies/jwt.strategy.ts#L14) | Unsupported or implicit key |
| 3 | `NEST-JWT-001` | [backend/src/auth/auth.service.ts:50](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.service.ts#L50) | Unresolved payload or options |
| 4 | `NEST-MOD-001` | [backend/src/app.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/app.module.ts#L12) | Unresolved import marker |
| 5 | `NEST-MOD-001` | [backend/src/auth/auth.module.ts:11](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L11) | Unresolved import marker |
| 6 | `NEST-MOD-001` | [backend/src/auth/auth.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L12) | Unresolved import marker |
| 7 | `NEST-MOD-002` | [backend/src/app.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/app.module.ts#L12) | Unresolved import marker |
| 8 | `NEST-MOD-002` | [backend/src/auth/auth.module.ts:11](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L11) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [backend/src/auth/auth.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L12) | Unresolved import marker |
| 10 | `NEST-MOD-003` | [backend/src/app.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/app.module.ts#L12) | Unresolved import marker |
| 11 | `NEST-MOD-003` | [backend/src/auth/auth.module.ts:11](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L11) | Unresolved import marker |
| 12 | `NEST-MOD-003` | [backend/src/auth/auth.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L12) | Unresolved import marker |
| 13 | `NEST-MOD-004` | [backend/src/app.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/app.module.ts#L12) | Unresolved collection entry |
| 14 | `NEST-MOD-004` | [backend/src/auth/auth.module.ts:11](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L11) | Unresolved collection entry |
| 15 | `NEST-MOD-004` | [backend/src/auth/auth.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L12) | Unresolved collection entry |
| 16 | `NEST-MOD-005` | [backend/src/app.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/app.module.ts#L12) | Unresolved collection entry |
| 17 | `NEST-MOD-005` | [backend/src/auth/auth.module.ts:11](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L11) | Unresolved collection entry |
| 18 | `NEST-MOD-005` | [backend/src/auth/auth.module.ts:12](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/auth.module.ts#L12) | Unresolved collection entry |
| 19 | `NEST-PASSPORT-001` | [backend/src/auth/strategies/jwt.strategy.ts:13](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/strategies/jwt.strategy.ts#L13) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 20 | `NEST-PIPE-002` | [backend/src/main.ts:16](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/main.ts#L16) | Unresolved callable member transform |
| 21 | `NEST-REFLECTOR-001` | [backend/src/auth/guards/roles.guard.ts:11](https://github.com/Sammuelsantoos/ecommerce-fullstack/blob/8085a23b0af7d60b04931c4113f6fbd9792efe48/backend/src/auth/guards/roles.guard.ts#L11) | Unresolved argument of @nestjs/core#Reflector |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.0 | 0 | 75 | 0 | 185 |
| `supertest` | 7.3.1 | 0 | 203 | 0 | 0 |
| `@nestjs/core` | 12.1.2 | 0 | 73 | 19 | 0 |
| `react` | 19.3.0 | 0 | 15 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 12 | 0 | 1 |
| `react-hook-form` | 7.89.0 | 0 | 10 | 0 | 0 |
| `@nestjs/testing` | 12.1.2 | 0 | 8 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 7 | 0 | 0 |
| `@nestjs/jwt` | 12.0.2 | 0 | 2 | 1 | 1 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 3 |
| `zustand` | 5.0.15 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **412** | **21** | **191** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 10 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 8 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 10 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 6 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 8 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 74 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 9 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 74 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 16 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 8 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 12 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 10 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 4 | 0 | 8 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 10 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 38 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 106 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 38 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 21 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 5 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `@prisma/client`, `passport`, `pg`, `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@hookform/resolvers`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@tailwindcss/turbopack`, `@types/bcrypt`, `@types/express`, `@types/jest`, `@types/node`, `@types/passport-jwt`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `class-transformer`, `class-validator`, `class-variance-authority`, `cn`, `dotenv`, `dotenv-cli`, `eslint`, `eslint-config-next`, `jest`, `jsdom`, `lucide-react`, `next-themes`, `oxlint`, `passport-jwt`, `prettier`, `prisma`, `reflect-metadata`, `shadcn`, `sonner`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sammuelsantoos/ecommerce-fullstack.git
cd ecommerce-fullstack
git checkout 8085a23b0af7d60b04931c4113f6fbd9792efe48
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
