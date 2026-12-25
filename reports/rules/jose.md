# Rules for jose

This page shows the evidence for each of the 13 rules for `jose`. The rules were reviewed for release 6.3.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 8 |
| Catches known mistakes, no decision in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`JOSE-001`](#jose-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`JOSE-002`](#jose-002) | Error | Catches known mistakes, decides in real code | 16 | 133 | 0 | 0 | 0 | 9 of 9 |
| [`JOSE-003`](#jose-003) | Error | Catches known mistakes, no decision in real code | 0 | 39 | 0 | 0 | 0 | 15 of 15 |
| [`JOSE-004`](#jose-004) | Error | Catches known mistakes, no decision in real code | 0 | 73 | 0 | 0 | 0 | 15 of 15 |
| [`JOSE-005`](#jose-005) | Error | Catches known mistakes, no decision in real code | 0 | 341 | 0 | 0 | 0 | 12 of 12 |
| [`JOSE-006`](#jose-006) | Error | Catches known mistakes, decides in real code | 35 | 74 | 0 | 0 | 0 | 12 of 12 |
| [`JOSE-007`](#jose-007) | Error | Catches known mistakes, decides in real code | 8 | 42 | 0 | 0 | 0 | 6 of 6 |
| [`JOSE-008`](#jose-008) | Error | Catches known mistakes, decides in real code | 83 | 13 | 0 | 0 | 0 | 18 of 18 |
| [`JOSE-009`](#jose-009) | Error | Catches known mistakes, decides in real code | 56 | 46 | 0 | 0 | 0 | 12 of 12 |
| [`JOSE-010`](#jose-010) | Error | Catches known mistakes, no decision in real code | 0 | 73 | 0 | 0 | 0 | 12 of 12 |
| [`JOSE-011`](#jose-011) | Error | Catches known mistakes, decides in real code | 559 | 141 | 0 | 0 | 0 | 18 of 18 |
| [`JOSE-012`](#jose-012) | Warning | Catches known mistakes, decides in real code | 2,165 | 0 | 0 | 0 | 0 | 69 of 69 |
| [`JOSE-013`](#jose-013) | Warning | Catches known mistakes, decides in real code | 684 | 0 | 0 | 0 | 0 | 24 of 24 |

## JOSE-001

jose 6.3.1 only publishes the './errors' and './base64url' subpaths. The internal 'jose/util/*' paths are absent from the package exports map, so importing them fails with ERR_PACKAGE_PATH_NOT_EXPORTED. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/package.json#L124-L131))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 4 of 4, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 4 of 4).

## JOSE-002

importJWK(jwk, alg?, options?) throws TypeError('JWK must be an object') for every input that is not a JSON Web Key object (null, boolean, string, array, number). ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 16 checks passed and 133 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 9 of 9 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 3 of 3, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 3 of 3).

## JOSE-003

The CompactSign and FlattenedSign constructors assert the payload is a Uint8Array and throw TypeError('payload must be an instance of Uint8Array') for literal strings, numbers, booleans, arrays and null. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 39 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 5 of 5, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 5 of 5, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 5 of 5).

## JOSE-004

The CompactEncrypt and FlattenedEncrypt constructors assert the plaintext is a Uint8Array and throw TypeError('plaintext must be an instance of Uint8Array') for literal strings, numbers, booleans, arrays and null. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 73 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 5 of 5, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 5 of 5, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 5 of 5).

## JOSE-005

decodeJwt(jwt) throws JWTInvalid('JWTs must use Compact JWS serialization, JWT must be a string') for non-string input and JWTInvalid('Invalid JWT') for an empty string, because the token is split into Compact JWS segments. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 341 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 4 of 4, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 4 of 4).

## JOSE-006

createLocalJWKSet(jwks) throws JWKSInvalid('JSON Web Key Set malformed') whenever the argument is not an object whose 'keys' member is an array (RFC 7517 section 5). ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 35 checks passed and 74 stayed open. The rule reached a decision in 15 repositories.
- **Known mistakes:** 12 of 12 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 4 of 4, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 4 of 4).

## JOSE-007

createRemoteJWKSet(url, { timeoutDuration }) throws TypeError('"timeoutDuration" option must be a non-negative integer') for a negative, fractional or non-finite number. Values of another type are ignored. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 42 stayed open. The rule reached a decision in 8 repositories.
- **Known mistakes:** 6 of 6 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 2 of 2, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 2 of 2).
- **Not counted:** 6 tries, because createRemoteJWKSet() ignores a timeoutDuration that is not a number.

## JOSE-008

calculateJwkThumbprint(key, digestAlgorithm?) throws TypeError('digestAlgorithm must be one of "sha256", "sha384", "sha512", "sha3-256", "sha3-384", or "sha3-512"') for any other digest name; the option defaults to sha256 when omitted. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 83 checks passed and 13 stayed open. The rule reached a decision in 20 repositories.
- **Known mistakes:** 18 of 18 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 6 of 6, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 6 of 6, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 6 of 6).

## JOSE-009

createRemoteJWKSet(url, options?) throws TypeError('url must be an instance of URL'); a string literal such as 'https://as.example.com/jwks' is not accepted. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 56 checks passed and 46 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 4 of 4, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 4 of 4).

## JOSE-010

importJWK(jwk, alg?, options?) throws TypeError('"alg" argument is required when "jwk.alg" is not present') when an asymmetric JWK (kty RSA/EC/OKP/AKP) carries no 'alg' member and no second argument is supplied; 'oct' JWKs are exempt. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 73 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 4 of 4, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 4 of 4).

## JOSE-011

JWTClaimsBuilder, the base class of SignJWT and EncryptJWT, throws TypeError('JWT Claims Set MUST be an object') when the constructor payload is not a plain object; omitting the argument is valid and defaults to {}. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 559 checks passed and 141 stayed open. The rule reached a decision in 118 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 18 of 18 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 6 of 6, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 6 of 6, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 6 of 6).

## JOSE-012

jwtVerify and the other async jose APIs return a Promise; an un-awaited call statement never throws the verification error and lets execution continue with a truthy Promise. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,165 checks passed and 0 stayed open. The rule reached a decision in 169 repositories.
- **New projects:** 22 decisions, no findings.
- **Known mistakes:** 69 of 69 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 23 of 23, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 23 of 23, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 23 of 23).

## JOSE-013

SignJWT#sign() and EncryptJWT#encrypt() are async and resolve to the compact JWT string; leaving the fluent chain un-awaited produces a Promise instead of a token. ([source](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 684 checks passed and 0 stayed open. The rule reached a decision in 143 repositories.
- **New projects:** 21 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 6.2.12: 8 of 8, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.2.14: 8 of 8, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 6.2.18: 8 of 8).

[All rules](../rules.md)
