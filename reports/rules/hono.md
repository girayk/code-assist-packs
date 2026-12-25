# Rules for hono

This page shows the evidence for each of the 19 rules for `hono`. The rules were reviewed for release 5.0.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 13 |
| Catches known mistakes, no decision in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`HONO-001`](#hono-001) | Warning | Catches known mistakes, decides in real code | 34 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`HONO-002`](#hono-002) | Error | Catches known mistakes, decides in real code | 7 | 2 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-003`](#hono-003) | Error | Catches known mistakes, decides in real code | 8 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`HONO-004`](#hono-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`HONO-005`](#hono-005) | Warning | Catches known mistakes, decides in real code | 21 | 1 | 0 | 0 | 0 | 3 of 3 |
| [`HONO-006`](#hono-006) | Error | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-007`](#hono-007) | Error | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-008`](#hono-008) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-009`](#hono-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-010`](#hono-010) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-011`](#hono-011) | Warning | Catches known mistakes, decides in real code | 7 | 4 | 0 | 0 | 0 | 9 of 9 |
| [`HONO-012`](#hono-012) | Warning | Catches known mistakes, no decision in real code | 0 | 2 | 0 | 0 | 0 | 3 of 3 |
| [`HONO-013`](#hono-013) | Warning | Catches known mistakes, decides in real code | 4 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`HONO-014`](#hono-014) | Error | Catches known mistakes, decides in real code | 1 | 2 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-015`](#hono-015) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`HONO-016`](#hono-016) | Error | Catches known mistakes, decides in real code | 1 | 21 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-017`](#hono-017) | Warning | Catches known mistakes, decides in real code | 6 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`HONO-018`](#hono-018) | Error | Catches known mistakes, decides in real code | 2 | 3 | 0 | 0 | 0 | 9 of 9 |
| [`HONO-019`](#hono-019) | Error | Catches known mistakes, decides in real code | 2 | 4 | 0 | 0 | 0 | 9 of 9 |

## HONO-001

The consumer Node.js engine declaration must overlap the range supported by Hono. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 34 checks passed and 0 stayed open. The rule reached a decision in 26 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 1 of 1, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 1 of 1, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 1 of 1).

## HONO-002

hono/jwt verify() requires an algorithm or an options object containing alg. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L114-L116))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7 checks passed and 2 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-003

validator() requires a validation callback; the middleware invokes it for every request. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 3 of 3, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 3 of 3, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 3 of 3).

## HONO-004

Hono 5 removed app.fire() and app.mount(). ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L141-L142))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 4 of 4, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 4 of 4, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 4 of 4).

## HONO-005

hono/jwt sign() only implements the documented JWS algorithms; an unknown algorithm throws JwtAlgorithmNotImplemented. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 1 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 1 of 1, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 1 of 1, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 1 of 1).

## HONO-006

The hono/jwt jwt() middleware requires an explicit alg option. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/jwt/jwt.ts#L70-L72))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-007

The hono/jwt jwt() middleware requires a secret option. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/jwt/jwt.ts#L66-L68))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-008

Hono 5 removed getColorEnabledAsync() from hono/utils/color. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L29-L39))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-009

Hono 5 removed checkOptionalParameter() from hono/utils/url; it is an internal router helper. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L41-L43))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-010

Hono 5 removed getQueryStrings() from hono/utils/url. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L167-L167))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-011

Hono 5 removed the flat bearerAuth message options; they are silently ignored. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L153-L153))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7 checks passed and 4 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 3 of 3, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 3 of 3, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 3 of 3).

## HONO-012

Hono 5 removed the serveStatic pathResolve option; it was unused. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L154-L154))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 2 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 1 of 1, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 1 of 1, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 1 of 1).

## HONO-013

Hono 5 moved the toSSG hook options into plugins; the flat hook keys are silently ignored. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L156-L164))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 3 of 3, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 3 of 3, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 3 of 3).

## HONO-014

verify() options object requires an explicit alg; a missing or undefined alg throws JwtAlgorithmRequired. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L128-L130))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 2 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-015

c.jsonT(), c.stream() and c.streamText() were removed from Context (v4 removal list); they are absent from the v5 Context. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L196-L198))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 3 of 3, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 3 of 3, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 3 of 3).

## HONO-016

setCookie() throws when a truthy partitioned option is supplied without a truthy secure option. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 21 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-017

bearerAuth() throws when its options have neither a `token` nor a `verifyToken` key; with an undefined value it starts and answers every request with 401. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/bearer-auth/index.ts#L85-L87))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 5 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 2 of 2, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 2 of 2).

## HONO-018

jwk() throws unless the options object provides `keys` or `jwks_uri`. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/jwk/jwk.ts#L70-L72))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 3 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 3 of 3, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 3 of 3, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 3 of 3).

## HONO-019

verifyWithJwks() rejects unless its options object provides `keys` or `jwks_uri`. ([source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L263-L265))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 4 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 5.0.3: 3 of 3, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 5.0.2: 3 of 3, [foundry-rs/book](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) with release 5.0.3: 3 of 3).

[All rules](../rules.md)
