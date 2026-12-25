# Rules for jsonwebtoken

This page shows the evidence for each of the 17 rules for `jsonwebtoken`. The rules were reviewed for release 9.0.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 16 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`JWT-001`](#jwt-001) | Error | Catches known mistakes, decides in real code | 650 | 95 | 0 | 0 | 0 | 12 of 12 |
| [`JWT-002`](#jwt-002) | Error | Catches known mistakes, decides in real code | 194 | 546 | 0 | 0 | 0 | 12 of 12 |
| [`JWT-003`](#jwt-003) | Error | Catches known mistakes, decides in real code | 1 | 390 | 0 | 0 | 0 | 12 of 12 |
| [`JWT-004`](#jwt-004) | Error | Catches known mistakes, decides in real code | 27 | 262 | 0 | 0 | 0 | 12 of 12 |
| [`JWT-005`](#jwt-005) | Warning | Catches known mistakes, decides in real code | 63 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`JWT-006`](#jwt-006) | Error | Catches known mistakes, decides in real code | 630 | 115 | 0 | 0 | 0 | 9 of 9 |
| [`JWT-007`](#jwt-007) | Error | Catches known mistakes, decides in real code | 630 | 115 | 0 | 0 | 0 | 30 of 30 |
| [`JWT-008`](#jwt-008) | Error | Catches known mistakes, decides in real code | 441 | 126 | 0 | 0 | 0 | 12 of 12 |
| [`JWT-009`](#jwt-009) | Warning | Catches known mistakes, decides in real code | 327 | 64 | 0 | 0 | 0 | 6 of 6 |
| [`JWT-010`](#jwt-010) | Error | Catches known mistakes, no decision in real code | 0 | 62 | 0 | 0 | 0 | 9 of 9 |
| [`JWT-011`](#jwt-011) | Error | Catches known mistakes, decides in real code | 450 | 117 | 0 | 0 | 0 | 9 of 9 |
| [`JWT-012`](#jwt-012) | Error | Catches known mistakes, decides in real code | 452 | 115 | 0 | 0 | 0 | 24 of 24 |
| [`JWT-013`](#jwt-013) | Error | Catches known mistakes, decides in real code | 115 | 62 | 0 | 0 | 0 | 9 of 9 |
| [`JWT-014`](#jwt-014) | Error | Catches known mistakes, decides in real code | 115 | 62 | 0 | 0 | 0 | 12 of 12 |
| [`JWT-015`](#jwt-015) | Error | Catches known mistakes, decides in real code | 450 | 117 | 0 | 0 | 0 | 12 of 12 |
| [`JWT-016`](#jwt-016) | Warning | Catches known mistakes, decides in real code | 113 | 64 | 0 | 0 | 0 | 6 of 6 |
| [`JWT-017`](#jwt-017) | Warning | Catches known mistakes, decides in real code | 112 | 62 | 0 | 1 | 2 | 12 of 12 |

## JWT-001

jsonwebtoken sign() requires a payload. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 650 checks passed and 95 stayed open. The rule reached a decision in 155 repositories.
- **New projects:** 50 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 4 of 4, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 4 of 4).

## JWT-002

jsonwebtoken sign() requires a non-empty secret or private key unless the algorithm is none. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 194 checks passed and 546 stayed open. The rule reached a decision in 30 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 4 of 4, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 4 of 4).

## JWT-003

jsonwebtoken verify() requires a non-empty token string: an empty or missing token gives JsonWebTokenError jwt must be provided, another type jwt must be a string. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 390 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 4 of 4, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 4 of 4).

## JWT-004

jsonwebtoken verify() requires a secret or public key unless the algorithms option includes 'none'. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 27 checks passed and 262 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 4 of 4, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 4 of 4).

## JWT-005

The consumer Node.js engine declaration must overlap the range supported by jsonwebtoken. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 63 checks passed and 0 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 1 of 1, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 1 of 1).

## JWT-006

jsonwebtoken sign() rejects unknown option keys such as the removed expiresInSeconds. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 630 checks passed and 115 stayed open. The rule reached a decision in 147 repositories.
- **New projects:** 49 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 3 of 3, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 3 of 3).

## JWT-007

jsonwebtoken sign() rejects unknown option keys such as the removed expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds and headers. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 630 checks passed and 115 stayed open. The rule reached a decision in 147 repositories.
- **New projects:** 49 decisions, no findings.
- **Known mistakes:** 30 of 30 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 10 of 10, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 10 of 10, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 10 of 10).

## JWT-008

jsonwebtoken sign() only supports the documented JWS algorithms. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 441 checks passed and 126 stayed open. The rule reached a decision in 135 repositories.
- **New projects:** 44 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 4 of 4, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 4 of 4).

## JWT-009

jsonwebtoken verify() only accepts token algorithms that jws supports. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 327 checks passed and 64 stayed open. The rule reached a decision in 131 repositories.
- **New projects:** 46 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 2 of 2, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 2 of 2).

## JWT-010

jsonwebtoken verify() requires a non-empty string nonce when the nonce option is provided. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 62 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 3 of 3, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 3 of 3).

## JWT-011

jsonwebtoken sign() requires noTimestamp to be a boolean when the option is provided. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 450 checks passed and 117 stayed open. The rule reached a decision in 138 repositories.
- **New projects:** 45 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 3 of 3, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 3 of 3).

## JWT-012

jsonwebtoken sign() requires mutatePayload, allowInsecureKeySizes and allowInvalidAsymmetricKeyTypes to be booleans when provided. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 452 checks passed and 115 stayed open. The rule reached a decision in 138 repositories.
- **New projects:** 45 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 8 of 8, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 8 of 8, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 8 of 8).

## JWT-013

jsonwebtoken verify() rejects a truthy non-number clockTimestamp; numbers and falsy placeholders are accepted. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 115 checks passed and 62 stayed open. The rule reached a decision in 54 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 3 of 3, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 3 of 3).

## JWT-014

jsonwebtoken verify() requires allowInvalidAsymmetricKeyTypes to be a boolean when provided; null is rejected. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 115 checks passed and 62 stayed open. The rule reached a decision in 54 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 4 of 4, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 4 of 4).

## JWT-015

jsonwebtoken sign() requires options.header to be a plain object: a string, array, number, boolean or null header throws Error('"header" must be an object'). ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 450 checks passed and 117 stayed open. The rule reached a decision in 137 repositories.
- **New projects:** 45 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 4 of 4, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 4 of 4).

## JWT-016

verify() matches the token header algorithm with options.algorithms.indexOf(alg). A string allow-list is silently substring-matched ('HS256,RS256' matches 'RS256'), so the option must be an array of algorithm names. No upstream rejection test exists because the misuse does not throw, so the rule is advisory. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 113 checks passed and 64 stayed open. The rule reached a decision in 53 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 2 of 2, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 2 of 2).

## JWT-017

Options ignoreExpiration and ignoreNotBefore disable the exp and nbf checks entirely. They are supported for legitimate clock-skew or replay-inspection cases but silently turn a verified token into a non-expiring credential; no upstream test rejects the option, so the rule is advisory. ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 112 checks passed and 62 stayed open. The rule reached a decision in 54 repositories.
- **Findings:** 1 wrong, 2 unclear.
- **Corrected:** with v2026.12.24, 1 finding was wrong. Now it is 1.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.0.3: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 9.0.3: 4 of 4, [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) with release 9.0.3: 4 of 4).

Every finding with its verdict is listed in [jsonwebtoken.csv](jsonwebtoken.csv).

[All rules](../rules.md)
