# passport pack (v0)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for `passport`, pinned to **passport 0.7.0** (upstream
`jaredhanson/passport` commit `33b92f96616642864844753a481df7c5b823e047`,
resolved from the npm `gitHead`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository at that commit; every best practice cites
official Passport documentation or the pinned source. See [evidence.md](evidence.md) for the rule
ledger, the smoke-test matrix and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (6: 1 blocking, 5 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| PASSPORT-001 | manifest `engines.node` | no | Consumer Node.js range must overlap `>= 0.4.0`. |
| PASSPORT-002 | call `passport.authenticate` / `passport.authorize` argument 0 | no | `authenticate()`/`authorize()` need a strategy name/instance first argument; without one every request fails with 401. |
| PASSPORT-003 | call `passport.use` argument 0 | yes | `passport.use()` without a strategy throws: `TypeError` reading `name`, or `Authentication strategies must have a name`. |
| PASSPORT-004 | call `passport.authenticate` options `session`/`keepSessionInfo`/`failWithError`/`authInfo` | no | These options are read by truthiness (`authInfo` only by `false`), so non-boolean literals can flip behaviour. |
| PASSPORT-005 | call `passport.authenticate` options `successRedirect`/`failureRedirect` | no | Redirects must be non-empty strings when present; an empty string is ignored. |
| PASSPORT-006 | call `passport.initialize` option `userProperty` | no | Empty `userProperty` is ignored and `req.user` keeps being written. |

The complete, engine-independent inventory of 48 catalogued rows (public API,
request extensions, session strategy, serialization and error contracts) is in
[sdk-contracts.md](sdk-contracts.md), including the engine gaps such as
`req.login`/`req.logout` callback requirements that cannot be matched through the
`passport` package origin.

## Best practices (22 across 5 topics)

`core` renders inline in `guides/passport.md`; the other topics render as
`guides/passport/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code patterns,
a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | Boot-time registration, middleware order, verify three-outcome contract, explicit strategy names, isolated instances for tests and minimal strategy packages. |
| strategies-and-verify | 4 | Password hashing in verify, normalized profiles, OAuth state and callback URLs, bearer/token API strategies with `session: false`. |
| sessions-and-serialization | 4 | Minimal `serializeUser`, `express-session` configuration, session regeneration and `keepSessionInfo`, explicit `req.login` after sign-up. |
| security-and-logout | 4 | Asynchronous `req.logout(cb)`, POST/DELETE logout with CSRF, `req.isAuthenticated()` guards, non-enumerating failure messages. |
| middleware-and-errors | 5 | Default vs custom callback handling, forwarding errors, unknown-strategy failures at request time, `assignProperty`/`authorize` for linking, avoiding private `_passport` internals. |

## Scope boundaries

- Individual strategy packages (`passport-local`, `passport-google-oauth20`,
  `passport-openidconnect`, …) are separate dependencies with their own options;
  guidance names them only where the core contract requires it.
- Session storage backends (`express-session` stores) are configuration concerns
  documented as best practices. `cookie-session` cannot be used for logins since
  0.6.0: its session has no `regenerate()` and `save()`.
- Framework integration beyond Connect/Express middleware (`req` extensions) is
  catalogued in [sdk-contracts.md](sdk-contracts.md).
