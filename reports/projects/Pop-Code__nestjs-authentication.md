# Pop-Code/nestjs-authentication

The scan reported no problems. 67 of the 1,000 checks stayed open.

| | |
|---|---|
| Project | [Pop-Code/nestjs-authentication](https://github.com/Pop-Code/nestjs-authentication), "A NestJS module that supports multiple authentication providers, built on passport" |
| Commit | [`4fe30ad`](https://github.com/Pop-Code/nestjs-authentication/tree/4fe30ad9f03722f8d981c774893cf95ce2a353d2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 102 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,000 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 905 | The code follows the rule |
| Open | 67 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 28 | The rule does not concern this place or the installed version |
| **Total** | **1,000** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Pop-Code__nestjs-authentication.csv](Pop-Code__nestjs-authentication.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 27 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **67** | |

<details>
<summary>All 67 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/strategies/jwt.ts:193](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L193) | Unresolved condition argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [test/docs/identity-providers.e2e.spec.ts:122](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/identity-providers.e2e.spec.ts#L122) | Unresolved condition argument of jsonwebtoken#default.sign |
| 3 | `JWT-002` | [test/strategies.spec.ts:68](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/strategies.spec.ts#L68) | Unresolved condition argument of jsonwebtoken#default.sign |
| 4 | `JWT-003` | [src/strategies/jwt.ts:117](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L117) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-003` | [test/user.shape.spec.ts:155](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/user.shape.spec.ts#L155) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-003` | [test/user.shape.spec.ts:162](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/user.shape.spec.ts#L162) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-004` | [src/strategies/jwt.ts:117](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L117) | Unresolved condition argument of jsonwebtoken#default.verify |
| 8 | `JWT-006` | [src/strategies/jwt.ts:193](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L193) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 9 | `JWT-006` | [test/docs/identity-providers.e2e.spec.ts:122](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/identity-providers.e2e.spec.ts#L122) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 10 | `JWT-006` | [test/strategies.spec.ts:68](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/strategies.spec.ts#L68) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 11 | `JWT-007` | [src/strategies/jwt.ts:193](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L193) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 12 | `JWT-007` | [test/docs/identity-providers.e2e.spec.ts:122](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/identity-providers.e2e.spec.ts#L122) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 13 | `JWT-007` | [test/strategies.spec.ts:68](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/strategies.spec.ts#L68) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 14 | `JWT-008` | [src/strategies/jwt.ts:193](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L193) | Cannot verify jsonwebtoken#default.sign algorithm |
| 15 | `JWT-008` | [test/docs/identity-providers.e2e.spec.ts:122](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/identity-providers.e2e.spec.ts#L122) | Cannot verify jsonwebtoken#default.sign algorithm |
| 16 | `JWT-008` | [test/strategies.spec.ts:68](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/strategies.spec.ts#L68) | Cannot verify jsonwebtoken#default.sign algorithm |
| 17 | `JWT-009` | [src/strategies/jwt.ts:117](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L117) | Cannot verify jsonwebtoken#default.verify algorithms |
| 18 | `JWT-010` | [src/strategies/jwt.ts:117](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L117) | Cannot verify jsonwebtoken#default.verify nonce |
| 19 | `JWT-011` | [src/strategies/jwt.ts:193](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L193) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 20 | `JWT-011` | [test/docs/identity-providers.e2e.spec.ts:122](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/identity-providers.e2e.spec.ts#L122) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 21 | `JWT-011` | [test/strategies.spec.ts:68](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/strategies.spec.ts#L68) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 22 | `JWT-012` | [src/strategies/jwt.ts:193](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L193) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 23 | `JWT-012` | [test/docs/identity-providers.e2e.spec.ts:122](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/identity-providers.e2e.spec.ts#L122) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 24 | `JWT-012` | [test/strategies.spec.ts:68](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/strategies.spec.ts#L68) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 25 | `JWT-013` | [src/strategies/jwt.ts:117](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L117) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 26 | `JWT-014` | [src/strategies/jwt.ts:117](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L117) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 27 | `JWT-015` | [src/strategies/jwt.ts:193](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L193) | Cannot verify jsonwebtoken#default.sign header |
| 28 | `JWT-015` | [test/docs/identity-providers.e2e.spec.ts:122](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/identity-providers.e2e.spec.ts#L122) | Cannot verify jsonwebtoken#default.sign header |
| 29 | `JWT-015` | [test/strategies.spec.ts:68](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/strategies.spec.ts#L68) | Cannot verify jsonwebtoken#default.sign header |
| 30 | `JWT-016` | [src/strategies/jwt.ts:117](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L117) | Cannot verify jsonwebtoken#default.verify algorithms |
| 31 | `JWT-017` | [src/strategies/jwt.ts:117](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/strategies/jwt.ts#L117) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 32 | `NEST-GQL-005` | [test/docs/graphql.e2e.spec.ts:62](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/graphql.e2e.spec.ts#L62) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 33 | `NEST-GQL-005` | [test/e2e/graphql.e2e.spec.ts:66](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/graphql.e2e.spec.ts#L66) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 34 | `NEST-GUARD-001` | [test/docs/protect-routes.e2e.spec.ts:43](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/protect-routes.e2e.spec.ts#L43) | Unresolved callable member canActivate |
| 35 | `NEST-GUARD-001` | [test/e2e/app.ts:25](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/app.ts#L25) | Unresolved callable member canActivate |
| 36 | `NEST-GUARD-001` | [test/e2e/app.ts:31](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/app.ts#L31) | Unresolved callable member canActivate |
| 37 | `NEST-GUARD-001` | [test/e2e/app.ts:37](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/app.ts#L37) | Unresolved callable member canActivate |
| 38 | `NEST-GUARD-001` | [test/e2e/app.ts:43](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/app.ts#L43) | Unresolved callable member canActivate |
| 39 | `NEST-GUARD-001` | [test/e2e/app.ts:49](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/app.ts#L49) | Unresolved callable member canActivate |
| 40 | `NEST-GUARD-001` | [test/e2e/graphql.e2e.spec.ts:37](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/graphql.e2e.spec.ts#L37) | Unresolved callable member canActivate |
| 41 | `NEST-GUARD-001` | [test/e2e/graphql.e2e.spec.ts:43](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/graphql.e2e.spec.ts#L43) | Unresolved callable member canActivate |
| 42 | `NEST-GUARD-001` | [test/e2e/graphql.e2e.spec.ts:57](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/graphql.e2e.spec.ts#L57) | Unresolved callable member canActivate |
| 43 | `NEST-GUARD-001` | [test/e2e/rpc.e2e.spec.ts:14](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/rpc.e2e.spec.ts#L14) | Unresolved callable member canActivate |
| 44 | `NEST-GUARD-001` | [test/e2e/rpc.e2e.spec.ts:20](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/rpc.e2e.spec.ts#L20) | Unresolved callable member canActivate |
| 45 | `NEST-GUARD-001` | [test/e2e/ws.e2e.spec.ts:25](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/ws.e2e.spec.ts#L25) | Unresolved callable member canActivate |
| 46 | `NEST-GUARD-001` | [test/e2e/ws.e2e.spec.ts:31](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/ws.e2e.spec.ts#L31) | Unresolved callable member canActivate |
| 47 | `NEST-GUARD-001` | [test/e2e/ws.e2e.spec.ts:44](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/ws.e2e.spec.ts#L44) | Unresolved callable member canActivate |
| 48 | `NEST-GUARD-001` | [test/emailpassword.controller.ts:15](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/emailpassword.controller.ts#L15) | Unresolved callable member canActivate |
| 49 | `NEST-GUARD-001` | [test/emailpassword.controller.ts:28](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/emailpassword.controller.ts#L28) | Unresolved callable member canActivate |
| 50 | `NEST-GUARD-001` | [test/emailpassword.controller.ts:42](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/emailpassword.controller.ts#L42) | Unresolved callable member canActivate |
| 51 | `NEST-GUARD-001` | [test/emailpassword.controller.ts:53](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/emailpassword.controller.ts#L53) | Unresolved callable member canActivate |
| 52 | `NEST-GUARD-001` | [test/emailpassword.controller.ts:65](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/emailpassword.controller.ts#L65) | Unresolved callable member canActivate |
| 53 | `NEST-GUARD-001` | [test/jwt.controller.ts:13](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/jwt.controller.ts#L13) | Unresolved callable member canActivate |
| 54 | `NEST-GUARD-001` | [test/jwt.controller.ts:23](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/jwt.controller.ts#L23) | Unresolved callable member canActivate |
| 55 | `NEST-GUARD-001` | [test/jwt.controller.ts:34](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/jwt.controller.ts#L34) | Unresolved callable member canActivate |
| 56 | `NEST-GUARD-001` | [test/jwt.controller.ts:45](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/jwt.controller.ts#L45) | Unresolved callable member canActivate |
| 57 | `NEST-GUARD-001` | [test/mixed.controller.ts:14](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/mixed.controller.ts#L14) | Unresolved callable member canActivate |
| 58 | `NEST-GUARD-001` | [test/mixed.controller.ts:25](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/mixed.controller.ts#L25) | Unresolved callable member canActivate |
| 59 | `NEST-GUARD-001` | [test/mixed.controller.ts:37](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/mixed.controller.ts#L37) | Unresolved callable member canActivate |
| 60 | `NEST-GUARD-001` | [test/module.context.spec.ts:12](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/module.context.spec.ts#L12) | Unresolved callable member canActivate |
| 61 | `NEST-PASSPORT-001` | [test/docs/passport-strategies.e2e.spec.ts:19](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/passport-strategies.e2e.spec.ts#L19) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 62 | `NEST-PASSPORT-001` | [test/e2e/global.e2e.spec.ts:53](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/e2e/global.e2e.spec.ts#L53) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 63 | `NEST-REFLECTOR-002` | [src/guard.ts:180](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/guard.ts#L180) | Unresolved argument of @nestjs/core#Reflector |
| 64 | `NEST-REFLECTOR-002` | [src/guard.ts:216](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/guard.ts#L216) | Unresolved argument of @nestjs/core#Reflector |
| 65 | `NEST-REFLECTOR-002` | [src/scopes/service.ts:77](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/scopes/service.ts#L77) | Unresolved argument of @nestjs/core#Reflector |
| 66 | `NEST-REFLECTOR-002` | [src/scopes/service.ts:81](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/src/scopes/service.ts#L81) | Unresolved argument of @nestjs/core#Reflector |
| 67 | `SUPERTEST-001` | [test/docs/scopes.e2e.spec.ts:73](https://github.com/Pop-Code/nestjs-authentication/blob/4fe30ad9f03722f8d981c774893cf95ce2a353d2/test/docs/scopes.e2e.spec.ts#L73) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 794 | 1 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 48 | 31 | 26 |
| `@nestjs/testing` | 12.5.0 | 0 | 34 | 0 | 0 |
| `@nestjs/core` | 12.5.0 | 0 | 1 | 31 | 0 |
| `@nestjs/websockets` | 12.5.0 | 0 | 18 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 6 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 4 | 0 | 0 |
| `@nestjs/graphql` | 14.2.1 | 0 | 0 | 2 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 2 | 0 |
| `@apollo/server` | 5.5.2 | 0 | 0 | 0 | 1 |
| `graphql` | 16.11.0 | 0 | 0 | 0 | 1 |
| `@nestjs/microservices` | 12.5.0 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.5.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **905** | **67** | **28** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 10 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 7 | 3 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 2 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 7 | 3 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 7 | 3 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 3 | 3 | 4 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 3 | 3 | 4 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 3 | 3 | 4 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 3 | 3 | 4 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 2 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 27 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 34 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 6 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 3 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 3 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 6 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 3 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 88 | 1 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 28 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 260 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 63 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 151 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 203 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.2 (rules cover 6.x), `graphql` 16.11.0 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@eslint/js`, `@fastify/cookie`, `@fastify/secure-session`, `@fastify/session`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/platform-ws`, `@types/express`, `@types/express-session`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/passport`, `@types/passport-http`, `@types/passport-local`, `@types/passport-strategy`, `@types/supertest`, `@types/ws`, `eslint`, `express-session`, `graphql-ws`, `jest`, `jwks-rsa`, `passport-http`, `passport-local`, `passport-strategy`, `prettier`, `reflect-metadata`, `socket.io-client`, `ts-jest`, `ts-node`, `tsconfig-paths`, `typedoc`, `typescript`, `typescript-eslint`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pop-Code/nestjs-authentication.git
cd nestjs-authentication
git checkout 4fe30ad9f03722f8d981c774893cf95ce2a353d2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
