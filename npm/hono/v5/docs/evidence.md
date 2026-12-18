# Release evidence for 5.0.3

The [npm release metadata](https://registry.npmjs.org/hono/5.0.3) reports `gitHead` `046600606d8022e313104beba4afcc04a25ec2d3`, which is the [upstream commit](https://github.com/honojs/hono/commit/046600606d8022e313104beba4afcc04a25ec2d3) pinned here.

| Rule | Status | Evidence |
| --- | --- | --- |
| HONO-001 | Manifest | The release manifest declares `engines.node` as `>=22.12.0`. The check compares declared semver ranges. [Source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375). |
| HONO-002 | Test | `verify()` throws `JwtAlgorithmRequired` when the algorithm argument is absent, and again when an options object has no `alg`. The upstream test asserts the first case. [Source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L112-L116) and [upstream test](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.test.ts#L1700-L1716). |
| HONO-003 | Document | `validator()` receives a validation callback and invokes it for each request. The callback is required by the types; passing a non-function throws when the middleware runs. There is no upstream rejection test, so the rule is advisory. [Source](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174). |

### Scope and examples

The snippets use named imports from the `hono/jwt` and `hono/validator` subpaths. `readValue()` stands in for an opaque application value.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| JWT verify | `verify(token, secret)` | `verify(token, secret, 'HS256')` | `verify(token, secret, readValue() ? 'HS256' : undefined)` |
| Validator | `validator('json')` | `validator('json', (value) => value)` | `validator('json', readValue() ? callback : undefined)` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Cookie option bounds | `setCookie()` throws for `__Secure-` names without `Secure`, `__Host-` names with a domain, `Max-Age` or `Expires` beyond 400 days, and partitioned cookies without `Secure`. These are field-value and name-prefix relationships inside an options object; the engine can check presence but not cross-field values. |
| App instance methods | `new Hono()` accepts any options and returns the app. Chained route methods and `app.fire()` or `app.mount()` (removed in 5.0) are instance members, which the engine cannot track across a chain. See [MIGRATION.md](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L139-L168). |
| Signed cookie secrets | `getSignedCookie(c, secret)` needs a secret, but the helper reads it at request time and there is no pinned rejection to cite. |
