# hono

The [pack](../pack.json) pins the npm release [hono 5.0.3](https://registry.npmjs.org/hono/5.0.3)
at upstream commit [`046600606d8022e313104beba4afcc04a25ec2d3`](https://github.com/honojs/hono/commit/046600606d8022e313104beba4afcc04a25ec2d3).

## What this pack verifies

The selectors are deterministic call/instance contracts taken from the pinned `src/` tree, so
every finding is a static, false-positive-reviewed statement about the call site:

| Rule | What it catches |
| --- | --- |
| HONO-001 (manifest) | The consumer `engines.node` declaration must overlap Hono's `>=22.12.0` (advisory). |
| HONO-002 | `verify()` from `hono/jwt` called without an algorithm. |
| HONO-003 | `validator()` from `hono/validator` called without a validation callback. |
| HONO-004 | Removed `app.fire()` / `app.mount()` instance methods. |
| HONO-005 | `sign()` given an algorithm outside the 13 documented JWS algorithms (advisory). |
| HONO-006 | `jwt()` middleware options missing `alg`. |
| HONO-007 | `jwt()` middleware options missing `secret`. |
| HONO-008 | Removed `getColorEnabledAsync()` from `hono/utils/color`. |
| HONO-009 | Removed `checkOptionalParameter()` export. |
| HONO-010 | Removed `getQueryStrings()` export. |
| HONO-011 | Removed flat `bearerAuth` message options (advisory, silently ignored in v5). |
| HONO-012 | Removed `serveStatic` `pathResolve` option (advisory). |
| HONO-013 | Removed flat `toSSG()` hook options (advisory, moved to `plugins`). |
| HONO-014 | `verify()` options object without an explicit `alg`. |
| HONO-015 | Removed `c.jsonT()` / `c.stream()` / `c.streamText()` Context methods (advisory). |
| HONO-016 | `setCookie()` with `partitioned` but without `secure`. |
| HONO-017 | `bearerAuth()` without a `token` or `verifyToken` value (advisory). |
| HONO-018 | `jwk()` without `keys` or `jwks_uri` — throws at construction. |
| HONO-019 | `verifyWithJwks()` without `keys` or `jwks_uri` — rejects. |

### New rules in this release

- **HONO-017** — `bearerAuth({})` throws `bearer auth middleware requires options for "token" or
  "verifyToken"`. The guard is a key-presence check (`'token' in options || 'verifyToken' in
  options`), but the rule tests the value. `bearerAuth({ token: undefined })` starts and answers every
  request with 401, so the rule is advisory.
- **HONO-018** — `jwk({})` throws `JWK auth middleware requires options for either "keys" or
  "jwks_uri" or both`, so the rule flags a `jwk()` options object with neither `keys` nor `jwks_uri`.
- **HONO-019** — `verifyWithJwks(token, { allowedAlgorithms })` rejects unless its options object
  provides `keys` or `jwks_uri`; the rule checks the second argument.
- **HONO-001** (manifest) — Hono 5 is ESM-only and declares `engines.node: >=22.12.0`; the manifest
  rule compares the consumer's declared semver range with that range.

See [evidence.md](evidence.md) for per-rule evidence, the deferred/skipped zero-false-positive
omissions, and synthetic examples. See [sdk-contracts.md](sdk-contracts.md) for the engine-independent
inventory of throw sites, middleware option guards, lifecycle invariants and removed APIs.

## Best-practice topics

The pack ships 35 `bestPractices` entries (`HONO-BP-001` … `HONO-BP-035`). `core` entries render
inline in the release guide; the other topics render as separate guide files named
`hono/<topic>.md`:

- core
- routing-and-rpc
- middleware-and-context
- validation-and-types
- error-handling-and-security
- streaming-and-runtimes
- testing-and-deployment