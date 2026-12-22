# Release evidence for 0.7.0

The npm release [passport@0.7.0](https://registry.npmjs.org/passport/0.7.0)
publishes `gitHead` `33b92f96616642864844753a481df7c5b823e047`, which is the
pinned commit for this pack (`jaredhanson/passport`). All paths below are
relative to the repository root.

| Rule | Status | Evidence |
| --- | --- | --- |
| PASSPORT-001 | Manifest | `package.json` declares `engines.node: ">= 0.4.0"`. The check compares the declared semver range of the consumer manifest against this floor; a missing declaration is inapplicable and an unrecognised range is unresolved. [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52). |
| PASSPORT-002 | Document (advisory) | `Authenticator.prototype.authenticate(strategy, options, callback)` forwards the strategy argument to the framework adapter, and `authorize` does the same with `assignProperty = 'account'`. Calling either with no argument yields middleware that runs no strategy: every request is answered with 401 Unauthorized or the `failureRedirect`; with a callback it throws a `TypeError` while reading `challenge`. No synchronous throw exists, so the `present` argument contract is advisory. [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183). |
| PASSPORT-003 | Reproduced (blocking) | `Authenticator.prototype.use` falls into `strategy = name; name = strategy.name` when only one argument is given; with no arguments `strategy` is undefined and reading `.name` throws `TypeError`. With `undefined` or `null` as the name of a strategy it throws `Error('Authentication strategies must have a name')`, which `test/authenticator.test.js` asserts for a strategy instance without `name`. All forms were reproduced with the real package. [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66). |
| PASSPORT-004 | Document (advisory) | `options.session`, `keepSessionInfo` and `failWithError` are read by truthiness (`options.session === undefined ? true : options.session`), so a non-boolean literal such as `session: 'false'` is truthy and keeps the session enabled, while `0`, `null` and `''` switch it off. `authInfo` is compared with `false`, so `0` and `null` keep it on. `checks` with `expect: "boolean"` on argument 1 fields flags only definite non-boolean literals and leaves identifier option bags unresolved. [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35). |
| PASSPORT-005 | Document (advisory) | `successRedirect`/`failureRedirect` are passed to `res.redirect` after a truthiness test. An empty string is ignored: a failure gives 401 and a success calls `next()`. A number becomes a relative URL. `nonEmptyString` with `allowMissing` flags only literal misuse. [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149). |
| PASSPORT-006 | Document (advisory) | `initialize()` sets `req._userProperty` only `if (options.userProperty)`, so an empty string is ignored and the user keeps landing on `req.user`. `nonEmptyString` with `allowMissing` flags the empty/whitespace-free literal. [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63). |

### Scope and examples

Rules operate on the default import (`import passport from 'passport'`) and the
named `passport`/`default.*` forms. Every rule was smoke-tested against the real
`analyze()` engine with a violating fixture, a valid neighbour and an
unresolved/edge fixture (6 rules × 3 cases = 18 fixtures, plus 3 extra violating
variants, 21 total, all passing):

| Rule | Invalid input | Valid neighbour | Unresolved / edge input |
| --- | --- | --- | --- |
| PASSPORT-001 | `engines: { node: "0.2.0" }` | `engines: { node: ">=20" }` | `engines: { node: "team-runtime" }` |
| PASSPORT-002 | `passport.authenticate()`, `passport.authorize()` | `passport.authenticate('local', { failureRedirect: '/login' })`, `passport.authorize('google')`, `passport.session()` | `(passport.authenticate)(...middleware)` spread |
| PASSPORT-003 | `passport.use()` | `passport.use('local', strategy)` | `(passport.use)(...strategies)` spread |
| PASSPORT-004 | `passport.authenticate('local', { session: 'false' })` | `{ session: false }`, `{ session: false, keepSessionInfo: false }` | `passport.authenticate('local', options)` |
| PASSPORT-005 | `{ successRedirect: '' }`, `{ failureRedirect: 5 }` | `{ failureRedirect: '/login', successRedirect: '/' }` | `{ failureRedirect: redirect }` identifier |
| PASSPORT-006 | `passport.initialize({ userProperty: '' })` | `passport.initialize({ userProperty: 'currentUser' })`, `passport.initialize()` | `passport.initialize(options)` |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `req.logout()` without a callback throws `Error('req#logout requires a callback function')` | `req.logout` is installed on the request object by `initialize()`/`authenticate()` middleware, not exported by the `passport` package; selectors resolve origins from package exports and `req` is application-defined. Paired rejection test exists (`test/http/request.test.js`). | [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L53-L71) |
| `req.login(user)` without a callback throws `Error('req#login requires a callback function')` | Same receiver problem as logout; the function lives on `IncomingMessage` extensions. | [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L23-L46) |
| `passport.use(strategy)` where `strategy.name` is missing throws `Error('Authentication strategies must have a name')` | The name is a runtime property of a strategy instance created elsewhere; no static argument shape identifies a nameless strategy. | [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) |
| `passport.authenticate('unknown')` fails per request with `Unknown authentication strategy` | Strategy names are strings looked up at request time; proving a name is unregistered needs whole-program registry analysis. | [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L181-L193) |
| `passport.serializeUser(fn)` / `deserializeUser(fn)` require functions | The function argument is an identifier in virtually every valid app, so a `function` argument contract would report unresolved gaps on correct code; the contract is documented in [sdk-contracts.md](sdk-contracts.md) rows 17-18. | [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L270-L378) |
| `passport.authorize` options allow-list | Strategy-specific options (`scope`, `state`, `prompt`, …) are passed in the same options bag, so `allowedKeys` would flag valid provider options. | [Source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L70-L92) |

## Skipped (runtime-only / silent / false-positive risk)

- Session strategy without `express-session` (`Login sessions require session support…`): the trigger is the absence of `req.session`, a middleware-ordering property the engine does not model; catalogued as row 22 and best practice PASSPORT-BP-011.
- Session regeneration and fixation protection (`req.session.regenerate`): runtime behaviour of the session manager, documented in PASSPORT-BP-012 and rows 14-16.
- `passport.initialize({ compat })` legacy compatibility layer: it is a documented compatibility switch, not a contract violation; catalogued as rows 40-41 and PASSPORT-BP-022.
- `passport.unuse(name)` and `passport.transformAuthInfo(fn)` argument presence: low-value presence checks that would either add noise (gaps on identifiers) or duplicate `present` semantics already covered by PASSPORT-002/003; catalogued as rows 11 and 19.
