# jose pack (v6)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for `jose`, pinned to **jose 6.3.1** (upstream
`panva/jose` commit `c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb`, resolved from the
annotated tag `v6.3.1`).

`jose` 6 publishes no `engines` field in its `package.json`, so this pack has no
manifest compatibility rule; every deterministic check is an import, constructor,
call-signature, option or async-usage contract verified against `src/**`. Every
blocking rule was reproduced with the real package. See [evidence.md](evidence.md) for the rule
ledger, the smoke-test matrix and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (13: 11 blocking, 2 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| JOSE-001 | import of `jose/util/errors`, `jose/util/base64url` | yes | `jose` 6.3.1 only exports `./errors` and `./base64url`; the internal `util/*` paths are absent from the exports map. |
| JOSE-002 | call `importJWK` argument 0 | yes | Non-object input throws `TypeError('JWK must be an object')`. |
| JOSE-003 | `new CompactSign` / `new FlattenedSign` argument 0 | yes | Non-`Uint8Array` payload throws `TypeError('payload must be an instance of Uint8Array')`. |
| JOSE-004 | `new CompactEncrypt` / `new FlattenedEncrypt` argument 0 | yes | Non-`Uint8Array` plaintext throws `TypeError('plaintext must be an instance of Uint8Array')`. |
| JOSE-005 | call `decodeJwt` argument 0 | yes | Non-string input throws `JWTInvalid`; empty string throws `JWTInvalid('Invalid JWT')`. |
| JOSE-006 | call `createLocalJWKSet` argument 0 `keys` | yes | Missing/non-array `keys` throws `JWKSInvalid('JSON Web Key Set malformed')`. |
| JOSE-007 | call `createRemoteJWKSet` option `timeoutDuration` | yes | A negative, fractional or non-finite number throws `TypeError`; a value of another type is ignored. |
| JOSE-008 | call `calculateJwkThumbprint(…, digestAlgorithm)` | yes | Any digest other than the six supported names throws `TypeError`. |
| JOSE-009 | call `createRemoteJWKSet` argument 0 | yes | A string URL throws `TypeError('url must be an instance of URL')`. |
| JOSE-010 | call `importJWK(jwk)` without `alg` | yes | Asymmetric JWK without `alg` and without the second argument throws `TypeError`. |
| JOSE-011 | `new SignJWT` / `new EncryptJWT` argument 0 | yes | Non-object claims throw `TypeError('JWT Claims Set MUST be an object')`. |
| JOSE-012 | call of async jose APIs | no | `jwtVerify` and the other async APIs return a Promise that must be awaited or handled. |
| JOSE-013 | `SignJWT#sign` / `EncryptJWT#encrypt` chain | no | The producer methods are async; an un-awaited chain yields a Promise, not a token. |

The complete, engine-independent inventory of 64 catalogued rows (API contracts,
runtime throws, v6 removals and deprecated helpers) is in
[sdk-contracts.md](sdk-contracts.md), including the engine gaps that the current
AST engine cannot express without false positives.

## Best practices (27 across 5 topics)

`core` renders inline in `guides/jose.md`; the other topics render as
`guides/jose/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code
patterns, a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | ESM named exports, awaiting async APIs, the `errors` namespace, decode-vs-verify, passing bytes instead of strings. |
| signing-and-verification | 6 | `algorithms` allow-lists, issuer/audience/requiredClaims, clock tolerance, `SignJWT` builder, key/secret generation and detached payloads. |
| keys-and-jwks | 6 | `createRemoteJWKSet` caching and options, `createLocalJWKSet` shape, importers and `alg`, export hygiene, thumbprints, never trusting embedded keys. |
| encryption-and-jwe | 5 | `EncryptJWT`/`jwtDecrypt`, AEAD content encryption, key-management parameters, `JWEDecryptionFailed`, deprecated IV/CEK pinning. |
| security-and-v6 | 5 | Algorithm/key-type support matrix, CryptoKey instead of KeyObject, `customFetch`/`jwksCache`, `UnsecuredJWT`, the v5→v6 upgrade checklist. |

## Scope boundaries

- JWT *issuance policy* (claim names, token lifetimes, session storage) is
  application architecture and is covered as best practices, not rules.
- Node.js-only alternatives (`node:crypto` `createPublicKey`, `jsonwebtoken`)
  belong to their own packs.
- Remote JWKS *fetching infrastructure* (proxies, retries) is delegated to the
  `customFetch` option and documented as a best practice.
