# passport v0 — SDK & API contract inventory (engine-independent)

Pinned: **passport 0.7.0**, upstream `jaredhanson/passport` @
`33b92f96616642864844753a481df7c5b823e047` (npm `gitHead`).

This is a complete, engine-independent inventory of published API contracts,
runtime throws, request extensions and behaviour changes in the passport 0.x
line. It is written for the engine team to implement checks in parallel and for
AI agents to avoid real bugs. **No contract here was dropped or censored because
of what the current AST engine supports.** Every permalink was verified against
the pinned checkout (path exists, anchor in range).

Severity legend: **throw** = synchronous exception; **cb error** = error passed
to a callback / `next(err)`; **removed** = symbol no longer present;
**behavior** = silent behaviour change; **API** = documented contract not
enforced at runtime.

Mapping: rows covered by a deterministic rule name the rule id
(`PASSPORT-00x`); the rest are candidates with the engine gap recorded in
[evidence.md](evidence.md).

## A. Module surface and Authenticator API

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 1 | Default export is a singleton Authenticator | `const passport = require('passport')` | API: process-wide strategy registry, serializer list and session manager | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/index.js#L11-L11 · https://www.passportjs.org/concepts/authentication/ |
| 2 | `Passport` and `Authenticator` constructors are exported | `new passport.Passport()` | API: isolated authenticator for tests | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/index.js#L16-L17 |
| 3 | `Strategy` base class is re-exported from passport-strategy | `passport.Strategy` | API: custom strategy base | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/index.js#L18-L18 |
| 4 | Built-in session strategy is exposed on `strategies` | `passport.strategies.SessionStrategy` | API: session strategy constructor | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/index.js#L23-L24 |
| 5 | `init()` wires the Connect framework, the session strategy and the session manager | `const authenticator = new Authenticator()` | behavior: session strategy is pre-registered as `'session'` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L33-L37 |
| 6 | `use(strategy)` registers under `strategy.name`; `use(name, strategy)` overrides it | `passport.use(new LocalStrategy(verify))` | API: name resolution falls back to the strategy's own `name` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66 · https://www.passportjs.org/concepts/authentication/strategies/ |
| 7 | `use()` without any argument throws | `passport.use()` | throw: TypeError reading `name` of undefined (PASSPORT-003) | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L61 |
| 8 | `use(strategy)` with a nameless strategy throws | `authenticator.use(new Strategy())` | throw: `Error('Authentication strategies must have a name')` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L62-L62 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/test/authenticator.test.js#L57-L66 |
| 9 | `unuse(name)` deregisters a strategy | `passport.unuse('local')` | API: deletes the registry entry and returns the authenticator | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L82-L85 |
| 10 | `framework(fw)` swaps the adapter | `passport.framework(connect())` | API: object with `initialize`/`authenticate`; default is Connect | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L98-L101 |
| 11 | `initialize(options?)` returns middleware | `app.use(passport.initialize())` | API: patches `req.login`/`req.logout`/`req.isAuthenticated` and sets `req._sessionManager` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L129-L132 · https://www.passportjs.org/concepts/authentication/middleware/ |
| 12 | `authenticate(strategy, options?, callback?)` returns middleware | `passport.authenticate('local', { failureRedirect: '/login' })` | API: strategy name, array of names or Strategy instance; a missing argument gives 401 for every request (PASSPORT-002 advisory) | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L171-L173 |
| 13 | `authorize(strategy, options?, callback?)` sets `assignProperty = 'account'` | `passport.authorize('google')` | API: same as authenticate but writes `req.account` and leaves the login alone | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L203-L209 |
| 14 | `session(options?)` is `authenticate('session', options)` | `app.use(passport.session())` | API: restores the login session on each request | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L247-L249 · https://www.passportjs.org/concepts/authentication/ |
| 15 | `serializeUser(fn)` registers a serializer; internal call form is `(user, req?, done)` | `passport.serializeUser((user, cb) => cb(null, user.id))` | API: serializers run in registration order; a 'pass' error skips one | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L270-L315 |
| 16 | `deserializeUser(fn)`, `transformAuthInfo(fn)` register deserializers/transformers | `passport.deserializeUser((id, cb) => …)` | API: same chain semantics as serializeUser | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L330-L378 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L418-L420 |

## B. Request extensions

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 17 | `req.login(user, options?, done)` assigns `req.user` immediately and persists the login | `req.login(user, function (err) { res.redirect('/') })` | API: `options.session = false` skips persistence; done is optional only then | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L23-L35 · https://www.passportjs.org/concepts/authentication/ |
| 18 | `req.login` without a callback throws when a session manager is attached | `req.login(user)` inside a session-enabled route | throw: `Error('req#login requires a callback function')` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L35-L36 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/test/http/request.test.js#L632-L637 |
| 19 | `req.logout(options?, done)` clears `req.user` and the login session | `req.logout(function (err) { … })` | API: logout is asynchronous since 0.6.0 | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L53-L70 · https://www.passportjs.org/concepts/authentication/logout/ |
| 20 | `req.logout` without a callback throws when a session manager is attached | `req.logout()` inside a session-enabled route | throw: `Error('req#logout requires a callback function')` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L64-L65 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/test/http/request.test.js#L1053-L1058 |
| 21 | `req.isAuthenticated()` tests the user property | `if (!req.isAuthenticated()) return res.redirect('/login')` | API: truthiness check on `req._userProperty` (`user` by default) | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L79-L82 |
| 22 | `req.isUnauthenticated()` is the inverse of `isAuthenticated()` | `req.isUnauthenticated()` | API: negation of the user property | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L90-L92 |
| 23 | Requests generated by `authenticate()`/`initialize()` get the same extensions | calling `req.login` on a route guarded by authenticate | API: both middlewares attach `login/logIn/logout/logOut/isAuthenticated/isUnauthenticated` if absent | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L94-L102 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L51-L57 |

## C. Sessions and serialization

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 24 | `SessionManager.logIn` regenerates the session before storing the login | `req.login(user, cb)` with express-session | behavior: new session id guards against session fixation | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L14-L28 |
| 25 | Login/logout fail into the callback when `req.session` is missing | `req.login(user, cb)` without session middleware | cb error: `Login sessions require session support. Did you forget to use express-session middleware?` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L21-L21 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L64-L64 |
| 26 | The serialized value is stored at `req.session.passport.user` | `cb(null, user.id)` in serializeUser | API: `deserializeUser` receives this value on later requests | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L40-L44 · https://www.passportjs.org/concepts/authentication/ |
| 27 | `keepSessionInfo: true` merges the previous session data after login | `req.login(user, { keepSessionInfo: true }, cb)` | behavior: other session keys survive regeneration | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L37-L39 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/CHANGELOG.md#L15-L19 |
| 28 | The session is saved before the login callback runs | `req.login(user, cb)` | API: redirect after the session save completes | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L47-L52 |
| 29 | `logOut` deletes `req.session.passport.user` and saves | `req.logout(cb)` | behavior: reusing the old session id no longer authenticates | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L71-L76 |
| 30 | `logOut` regenerates the session after saving | `req.logout(cb)` | behavior: new session id after logout | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L83-L86 |
| 31 | `keepSessionInfo: true` also applies to logout | `req.logout({ keepSessionInfo: true }, cb)` | behavior: previous session keys merged into the new session | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/sessionmanager.js#L87-L89 |
| 32 | Missing deserializer or no deserialized user yields an error/callback | `passport.deserializeUser(cb)` without a user | cb error: `Failed to deserialize user out of session`, also for `cb(null, undefined)`; `cb(null, false)` or `cb(null, null)` for removed users | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L352-L360 |
| 33 | Missing serializer or failing serializers yield an error | `passport.serializeUser(cb)` without an object | cb error: `Failed to serialize user into session` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L292-L297 |

## D. Middleware flow and errors

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 34 | `authenticate` accepts `options` as a function (callback shorthand) | `passport.authenticate('local', function (err, user) { … })` | API: the function is treated as the custom callback and options become `{}` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L70-L75 · https://www.passportjs.org/concepts/authentication/middleware/ |
| 35 | Strategy names are cast to an array internally to support chains | `passport.authenticate(['basic', 'bearer'])` | API: strategies are attempted in order; the first non-failure ends the chain | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L89-L92 |
| 36 | `failureRedirect` redirects on failure instead of replying 401 | `passport.authenticate('local', { failureRedirect: '/login' })` | behavior: 302 to the redirect target; ignored when a callback is given (PASSPORT-005 checks non-empty literal) | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L148 |
| 37 | Default failure response is 401/500/status-driven | `passport.authenticate('bearer')` without callback | behavior: `res.statusCode = rstatus || 401`, ends the response | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L170-L177 |
| 38 | `successRedirect` redirects after a successful login | `passport.authenticate('local', { successRedirect: '/' })` | behavior: 302 after `req.login` completes (PASSPORT-005) | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L277-L279 |
| 39 | `assignProperty` writes the user elsewhere and `req.authInfo` is set by default in 0.7.0 | `passport.authenticate('google', { assignProperty: 'account' })` | API: `authInfo: false` disables the `req.authInfo` assignment | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L251-L256 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/CHANGELOG.md#L9-L13 |
| 40 | Unknown strategy name is a `next(err)` at request time | `passport.authenticate('lokal')` | cb error: `Unknown authentication strategy "lokal"` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L190-L193 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/test/middleware/authenticate.test.js#L36-L40 |
| 41 | Strategy challenge errors carry a status (default 401) | strategy calls `this.fail(challenge, 403)` | API: the response has this status; an `AuthenticationError` with `status` goes to `next(err)` only with `failWithError: true` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/errors/authenticationerror.js#L7-L13 |
| 42 | Session strategy without session support replies through `this.error` | `app.use(passport.session())` without express-session | cb error: `Login sessions require session support. Did you forget to use express-session middleware?` | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/strategies/session.js#L96-L98 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/test/strategies/session.test.js#L256-L262 |

## E. Behaviour changes recorded in the changelog

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 43 | 0.7.0 sets `req.authInfo` by default when `assignProperty` is used | `passport.authenticate('google', { assignProperty: 'account' })` | behavior: pass `authInfo: false` for the old output | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/CHANGELOG.md#L9-L13 |
| 44 | 0.6.0 adds `keepSessionInfo` to `authenticate()`, `req#login`, `req#logout` | `{ keepSessionInfo: true }` | behavior: session data survives regeneration only when requested | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/CHANGELOG.md#L15-L19 |
| 45 | 0.6.0 makes login/logout regenerate the session and clear its data | relying on pre-0.6 session keys after login | behavior: other session data is cleared by default | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/CHANGELOG.md#L21-L24 |
| 46 | 0.6.0 makes `req#logout()` asynchronous and callback-required | `req.logout(); res.redirect('/')` | throw: `req#logout requires a callback function` (see row 20) | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/CHANGELOG.md#L25-L26 |
| 47 | 0.6.0 session-fixation hardening | login/logout under XSS/physical access assumptions | behavior: regeneration protects against fixation; verify session store support | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/CHANGELOG.md#L28-L32 |
| 48 | 0.5.2 compatibility layer for 0.4-era strategies; 0.5.3 restores request extensions | `passport.initialize({ compat: true })`; strategies reading `req._passport` | deprecated pattern: keep compat for legacy strategies only, avoid `_passport` in new code | https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/CHANGELOG.md#L34-L60 · https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L65-L96 |
