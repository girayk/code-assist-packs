# yikenman/nestjs-kitchen

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [yikenman/nestjs-kitchen](https://github.com/yikenman/nestjs-kitchen), "Convenient tools to serve your NextJS application" |
| Commit | [`a4e6ba9`](https://github.com/yikenman/nestjs-kitchen/tree/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 272 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,291 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,111 | The code follows the rule |
| Open | 64 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 115 | The rule does not concern this place or the installed version |
| **Total** | **1,291** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [yikenman__nestjs-kitchen.csv](yikenman__nestjs-kitchen.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [packages/cache-manager/src/interceptors/cache.interceptor.ts:14](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/cache-manager/src/interceptors/cache.interceptor.ts#L14)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 48 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| **Total** | **64** | |

<details>
<summary>All 64 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `COOKIE-PARSER-001` | [packages/authz/src/utils/cookie-parsers.ts:22](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/utils/cookie-parsers.ts#L22) | A condition decides whether cookie-parser#default.JSONCookies runs |
| 2 | `COOKIE-PARSER-001` | [packages/authz/src/utils/cookie-parsers.ts:26](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/utils/cookie-parsers.ts#L26) | A condition decides whether cookie-parser#default.JSONCookies runs |
| 3 | `COOKIE-PARSER-001` | [packages/authz/src/utils/cookie-parsers.ts:41](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/utils/cookie-parsers.ts#L41) | A condition decides whether cookie-parser#default.JSONCookies runs |
| 4 | `COOKIE-PARSER-001` | [packages/authz/src/utils/cookie-parsers.ts:45](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/utils/cookie-parsers.ts#L45) | A condition decides whether cookie-parser#default.JSONCookies runs |
| 5 | `COOKIE-PARSER-002` | [packages/authz/src/utils/cookie-parsers.ts:23](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/utils/cookie-parsers.ts#L23) | A condition decides whether cookie-parser#default.signedCookies runs |
| 6 | `COOKIE-PARSER-002` | [packages/authz/src/utils/cookie-parsers.ts:42](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/utils/cookie-parsers.ts#L42) | A condition decides whether cookie-parser#default.signedCookies runs |
| 7 | `COOKIE-PARSER-005` | [packages/authz/src/utils/cookie-parsers.ts:23](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/utils/cookie-parsers.ts#L23) | A condition decides whether cookie-parser#default.signedCookies runs |
| 8 | `COOKIE-PARSER-005` | [packages/authz/src/utils/cookie-parsers.ts:42](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/utils/cookie-parsers.ts#L42) | A condition decides whether cookie-parser#default.signedCookies runs |
| 9 | `JWT-001` | [packages/authz/src/jwt/jwt-authz.service.ts:51](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L51) | A condition decides whether jsonwebtoken#default.sign runs |
| 10 | `JWT-002` | [packages/authz/src/jwt/jwt-authz.service.ts:48](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L48) | Unresolved condition argument of jsonwebtoken#default.sign |
| 11 | `JWT-002` | [packages/authz/src/jwt/jwt-authz.service.ts:51](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L51) | A condition decides whether jsonwebtoken#default.sign runs |
| 12 | `JWT-002` | [packages/authz/src/jwt/jwt-authz.service.ts:102](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L102) | Unresolved condition argument of jsonwebtoken#default.sign |
| 13 | `JWT-003` | [packages/authz/src/jwt/jwt-authz.guard.ts:148](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L148) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-003` | [packages/authz/src/jwt/jwt-authz.guard.ts:227](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L227) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-003` | [packages/authz/test/express.e2e-spec.ts:114](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/express.e2e-spec.ts#L114) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-003` | [packages/authz/test/express.e2e-spec.ts:118](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/express.e2e-spec.ts#L118) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-003` | [packages/authz/test/express.e2e-spec.ts:149](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/express.e2e-spec.ts#L149) | Unresolved argument of jsonwebtoken#default.verify |
| 18 | `JWT-003` | [packages/authz/test/express.e2e-spec.ts:222](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/express.e2e-spec.ts#L222) | Unresolved argument of jsonwebtoken#default.verify |
| 19 | `JWT-003` | [packages/authz/test/express.e2e-spec.ts:264](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/express.e2e-spec.ts#L264) | Unresolved argument of jsonwebtoken#default.verify |
| 20 | `JWT-003` | [packages/authz/test/express.e2e-spec.ts:268](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/express.e2e-spec.ts#L268) | Unresolved argument of jsonwebtoken#default.verify |
| 21 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:128](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L128) | Unresolved argument of jsonwebtoken#default.verify |
| 22 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:132](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L132) | Unresolved argument of jsonwebtoken#default.verify |
| 23 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:163](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L163) | Unresolved argument of jsonwebtoken#default.verify |
| 24 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:236](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L236) | Unresolved argument of jsonwebtoken#default.verify |
| 25 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:278](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L278) | Unresolved argument of jsonwebtoken#default.verify |
| 26 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:282](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L282) | Unresolved argument of jsonwebtoken#default.verify |
| 27 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:516](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L516) | Unresolved argument of jsonwebtoken#default.verify |
| 28 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:520](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L520) | Unresolved argument of jsonwebtoken#default.verify |
| 29 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:551](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L551) | Unresolved argument of jsonwebtoken#default.verify |
| 30 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:624](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L624) | Unresolved argument of jsonwebtoken#default.verify |
| 31 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:666](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L666) | Unresolved argument of jsonwebtoken#default.verify |
| 32 | `JWT-003` | [packages/authz/test/fastify.e2e-spec.ts:670](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/test/fastify.e2e-spec.ts#L670) | Unresolved argument of jsonwebtoken#default.verify |
| 33 | `JWT-004` | [packages/authz/src/jwt/jwt-authz.guard.ts:148](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L148) | Unresolved condition argument of jsonwebtoken#default.verify |
| 34 | `JWT-004` | [packages/authz/src/jwt/jwt-authz.guard.ts:227](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L227) | Unresolved condition argument of jsonwebtoken#default.verify |
| 35 | `JWT-006` | [packages/authz/src/jwt/jwt-authz.service.ts:48](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L48) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 36 | `JWT-006` | [packages/authz/src/jwt/jwt-authz.service.ts:51](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L51) | A condition decides whether jsonwebtoken#default.sign runs |
| 37 | `JWT-006` | [packages/authz/src/jwt/jwt-authz.service.ts:102](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L102) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 38 | `JWT-007` | [packages/authz/src/jwt/jwt-authz.service.ts:48](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L48) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 39 | `JWT-007` | [packages/authz/src/jwt/jwt-authz.service.ts:51](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L51) | A condition decides whether jsonwebtoken#default.sign runs |
| 40 | `JWT-007` | [packages/authz/src/jwt/jwt-authz.service.ts:102](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L102) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 41 | `JWT-008` | [packages/authz/src/jwt/jwt-authz.service.ts:48](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L48) | Cannot verify jsonwebtoken#default.sign algorithm |
| 42 | `JWT-008` | [packages/authz/src/jwt/jwt-authz.service.ts:51](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L51) | A condition decides whether jsonwebtoken#default.sign runs |
| 43 | `JWT-008` | [packages/authz/src/jwt/jwt-authz.service.ts:102](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L102) | Cannot verify jsonwebtoken#default.sign algorithm |
| 44 | `JWT-009` | [packages/authz/src/jwt/jwt-authz.guard.ts:148](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L148) | Cannot verify jsonwebtoken#default.verify algorithms |
| 45 | `JWT-009` | [packages/authz/src/jwt/jwt-authz.guard.ts:227](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L227) | Cannot verify jsonwebtoken#default.verify algorithms |
| 46 | `JWT-010` | [packages/authz/src/jwt/jwt-authz.guard.ts:148](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L148) | Cannot verify jsonwebtoken#default.verify nonce |
| 47 | `JWT-010` | [packages/authz/src/jwt/jwt-authz.guard.ts:227](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L227) | Cannot verify jsonwebtoken#default.verify nonce |
| 48 | `JWT-011` | [packages/authz/src/jwt/jwt-authz.service.ts:48](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L48) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 49 | `JWT-011` | [packages/authz/src/jwt/jwt-authz.service.ts:51](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L51) | A condition decides whether jsonwebtoken#default.sign runs |
| 50 | `JWT-011` | [packages/authz/src/jwt/jwt-authz.service.ts:102](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L102) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 51 | `JWT-012` | [packages/authz/src/jwt/jwt-authz.service.ts:48](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L48) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 52 | `JWT-012` | [packages/authz/src/jwt/jwt-authz.service.ts:51](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L51) | A condition decides whether jsonwebtoken#default.sign runs |
| 53 | `JWT-012` | [packages/authz/src/jwt/jwt-authz.service.ts:102](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L102) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 54 | `JWT-013` | [packages/authz/src/jwt/jwt-authz.guard.ts:148](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L148) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 55 | `JWT-013` | [packages/authz/src/jwt/jwt-authz.guard.ts:227](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L227) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 56 | `JWT-014` | [packages/authz/src/jwt/jwt-authz.guard.ts:148](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L148) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 57 | `JWT-014` | [packages/authz/src/jwt/jwt-authz.guard.ts:227](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L227) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 58 | `JWT-015` | [packages/authz/src/jwt/jwt-authz.service.ts:48](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L48) | Cannot verify jsonwebtoken#default.sign header |
| 59 | `JWT-015` | [packages/authz/src/jwt/jwt-authz.service.ts:51](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L51) | A condition decides whether jsonwebtoken#default.sign runs |
| 60 | `JWT-015` | [packages/authz/src/jwt/jwt-authz.service.ts:102](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.service.ts#L102) | Cannot verify jsonwebtoken#default.sign header |
| 61 | `JWT-016` | [packages/authz/src/jwt/jwt-authz.guard.ts:148](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L148) | Cannot verify jsonwebtoken#default.verify algorithms |
| 62 | `JWT-016` | [packages/authz/src/jwt/jwt-authz.guard.ts:227](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L227) | Cannot verify jsonwebtoken#default.verify algorithms |
| 63 | `JWT-017` | [packages/authz/src/jwt/jwt-authz.guard.ts:148](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L148) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 64 | `JWT-017` | [packages/authz/src/jwt/jwt-authz.guard.ts:227](https://github.com/yikenman/nestjs-kitchen/blob/a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8/packages/authz/src/jwt/jwt-authz.guard.ts#L227) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 1,001 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 93 | 56 | 36 |
| `@nestjs/testing` | 11.1.28 | 0 | 0 | 0 | 50 |
| `@nestjs/core` | 11.1.28 | 0 | 0 | 0 | 27 |
| `rxjs` | 7.8.2 | 1 | 14 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 2 | 8 | 0 |
| `pg` | 8.22.0 | 0 | 1 | 0 | 2 |
| `@nestjs/platform-fastify` | 11.1.28 | 0 | 0 | 0 | 0 |
| `fastify` | 5.10.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,111** | **64** | **115** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-001`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L103-L104) | 0 | 0 | 4 | 0 |
| [`COOKIE-PARSER-002`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L164) | 0 | 0 | 2 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 2 | 0 | 0 |
| [`COOKIE-PARSER-005`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L181) | 0 | 0 | 2 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 3 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 20 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 18 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 3 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 3 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 3 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 18 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 2 | 18 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 3 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 3 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 18 | 2 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 18 | 2 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 3 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 18 | 2 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 18 | 2 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 0 | 3 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 9 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 4 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 7 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 4 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 50 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 1 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 12 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 2 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 227 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 446 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 227 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 96 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.1.28 (rules cover 12.x), `@nestjs/platform-fastify` 11.1.28 (rules cover 12.x), `@nestjs/testing` 11.1.28 (rules cover 12.x).
- **No matching code.** The rules for `fastify` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/testing`, so their rules did not run.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@changesets/cli`, `@changesets/config`, `@fastify/cookie`, `@fastify/secure-session`, `@fastify/session`, `@keyv/redis`, `@nestjs/platform-express`, `@types/cookie-parser`, `@types/express`, `@types/express-session`, `@types/jest`, `@types/node`, `@types/picomatch`, `@types/supertest`, `cacheable`, `chokidar`, `cookie`, `csrf`, `dayjs`, `express-session`, `http-proxy-middleware`, `husky`, `jest`, `lint-staged`, `msgpackr`, `mybatis-mapper`, `node-object-hash`, `picomatch`, `rimraf`, `syncpack`, `tinyglobby`, `ts-jest`, `ts-node`, `tsconfig-paths`, `turbo`, `typescript`, `uid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/yikenman/nestjs-kitchen.git
cd nestjs-kitchen
git checkout a4e6ba92b1a25ebc6fffb7a02cdcf3600c1bc2b8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
