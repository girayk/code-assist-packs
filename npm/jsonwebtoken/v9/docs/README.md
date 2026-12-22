# jsonwebtoken pack (v9)

Deterministic checks, security best practices and an engine-independent SDK/API
contract inventory for `jsonwebtoken`, pinned to **jsonwebtoken 9.0.3** (upstream
`auth0/node-jsonwebtoken` commit
`ed59e76ea37a80f54b833668c02a5271984dcba3`, resolved from npm `gitHead` and
verified against GitHub).

This pack checks the required payload and secret arguments of `sign()`, the
required token and secret arguments of `verify()`, the removed sign option keys,
the sign and verify algorithm allow-lists, the sign/verify option types, the
declared Node.js engine range, and the three new security-surface rules added in
this release (see below). Every deterministic check is verified against the
pinned `sign.js` / `verify.js` / `lib/**` sources and, where one exists, the
paired upstream test. Every blocking rule was reproduced with the real package. See [evidence.md](evidence.md) for the rule ledger, the
smoke-test matrix and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (17: 13 blocking, 4 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| JWT-001 | call `sign()` argument 0 | yes | `sign()` fails with `payload is required` when the payload is `undefined`. |
| JWT-002 | call `sign()` argument 1 | yes | `sign()` fails with `secretOrPrivateKey must have a value` for a falsy key unless `algorithm: 'none'`. |
| JWT-003 | call `verify()` argument 0 | yes | `verify()` reports `jwt must be provided` / `jwt must be a string` for non-string tokens. |
| JWT-004 | call `verify()` argument 1 | yes | `verify()` reports `secret or public key must be provided` for a signed token without a key. Checked for calls without `algorithms`. |
| JWT-005 | manifest `engines.node` | no | The release declares `engines.node >= 12`. |
| JWT-006 | call `sign()` option keys | yes | `sign()` rejects unknown option keys (`expiresInSeconds` and friends). |
| JWT-007 | call `sign()` removed option keys | yes | `expiresInMinutes`, `notBeforeInMinutes`, `notBeforeInSeconds` and `headers` are rejected. |
| JWT-008 | call `sign()` option `algorithm` | yes | `algorithm` must be one of the supported JWS algorithms. |
| JWT-009 | call `verify()` option `algorithms` | no | `verify()` only accepts token algorithms that jws supports. |
| JWT-010 | call `verify()` option `nonce` | yes | A provided `nonce` must be a non-empty string. |
| JWT-011 | call `sign()` option `noTimestamp` | yes | `noTimestamp` must be a boolean. |
| JWT-012 | call `sign()` boolean options | yes | `mutatePayload`, `allowInsecureKeySizes` and `allowInvalidAsymmetricKeyTypes` must be booleans. |
| JWT-013 | call `verify()` option `clockTimestamp` | yes | A truthy non-number `clockTimestamp` is rejected. |
| JWT-014 | call `verify()` option `allowInvalidAsymmetricKeyTypes` | yes | Must be a boolean when provided; `null` is rejected. |
| JWT-015 | call `sign()` option `header` | yes | `header` must be a plain object (`"header" must be an object`). |
| JWT-016 | call `verify()` option `algorithms` type | no | A string `algorithms` value is substring-matched instead of element-matched, silently widening the allow-list. |
| JWT-017 | call `verify()` ignore flags | no | `ignoreExpiration` / `ignoreNotBefore` truthy disables the `exp` / `nbf` checks entirely. |

The complete, engine-independent inventory of 47 catalogued rows (entry points,
sign/verify option schemas, runtime throws, error classes and platform
constraints) is in [sdk-contracts.md](sdk-contracts.md), including the engine
gaps that the current AST engine cannot express without false positives.

## Best practices (15 across 3 topics)

`core` renders inline in `guides/jsonwebtoken.md`; the other two topics render as
`guides/jsonwebtoken/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, a `checklist`
and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | `verify` vs `decode`, pinned `algorithms`, key type vs algorithm family, error handling, issuer/audience/subject/jwtid claims. |
| signing-and-verification | 5 | Short-lived tokens, numeric `clockTolerance`, `maxAge` with `iat`, `kid` + `getKey` rotation, `complete: true`. |
| security-and-algorithms | 5 | Never allowing `none`, algorithm-confusion defences and the 9.0.0 CVEs, RSA key size and bypass flags, secret handling and rotation, payload confidentiality and X.509 limits. |

## Scope boundaries

- Session storage, refresh-token rotation protocols and OAuth/OIDC flows belong
  to the application; this pack documents the token library only.
- `jose` (Web Crypto, ESM) is covered by its own pack.
- X.509 chain validation is explicitly out of scope for the library (documented
  in the README TODO list and reflected in JWT-BP-015).
