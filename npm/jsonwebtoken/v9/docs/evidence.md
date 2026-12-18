# Release evidence for 9.0.3

The [npm release metadata](https://registry.npmjs.org/jsonwebtoken/9.0.3) reports `gitHead` `ed59e76ea37a80f54b833668c02a5271984dcba3`, which is the [upstream commit](https://github.com/auth0/node-jsonwebtoken/commit/ed59e76ea37a80f54b833668c02a5271984dcba3) pinned here.

| Rule | Status | Evidence |
| --- | --- | --- |
| JWT-001 | Test | `sign()` fails with `payload is required` when the first argument is `undefined`. [Source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) and [upstream test](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/test/jwt.hs.tests.js#L19-L23). |
| JWT-002 | Test | `sign()` fails with `secretOrPrivateKey must have a value` when the key is falsy and the algorithm is not `none`. The upstream test covers `undefined`, the empty string and `0`. [Source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) and [upstream test](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/test/async_sign.tests.js#L136-L145). |
| JWT-003 | Document | `verify()` reports `jwt must be provided` for a missing token and `jwt must be a string` for a non-string token. [Source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65). |
| JWT-004 | Test | `verify()` reports `secret or public key must be provided` when a signed token has no key. [Source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) and [upstream test](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/test/undefined_secretOrPublickey.tests.js#L7-L19). |
| JWT-005 | Manifest | The release manifest declares `engines.node` as `>=12`. The check compares declared semver ranges. [Source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63). |

### Scope and examples

The snippets use default and named imports from `jsonwebtoken`. `readValue()` stands in for an opaque application value.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Sign payload | `sign(undefined, secret)` | `sign({ sub: '1' }, secret)` | `sign(readValue() ? payload : undefined, secret)` |
| Sign secret | `sign(payload, undefined)` | `sign(payload, secret)` | `sign(payload, readValue() ? secret : undefined)` |
| Verify token | `verify(undefined, secret)` | `verify(token, secret)` | `verify(readValue() ? token : undefined, secret)` |
| Verify secret | `verify(token, undefined)` | `verify(token, secret)` | `verify(token, readValue() ? secret : undefined)` |
| Node range | `10.x` | `>=12` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Algorithm allow-list | `verify()` derives accepted algorithms from the key type when `algorithms` is omitted. A security rule should require an explicit allow-list, but the engine cannot compare a weak algorithm value or require a field only when the options argument is present. |
| Removed option keys | `expiresInMinutes`, `expiresInSeconds`, `notBeforeInMinutes`, `notBeforeInSeconds` and `headers` are no longer supported. The engine has no "field must be absent" check. See [CHANGELOG.md](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/CHANGELOG.md#L286-L295). |
| Options shape | `sign()` rejects arrays and strings for `options`, but accepts `null`. The engine's `plainObject` test rejects `null`, so it would report a false positive. |
| Payload and algorithm pairing | `expiresIn` is rejected when the payload already has `exp`, and the `none` algorithm exempts `sign()` from the secret requirement. Both need cross-argument context. |
