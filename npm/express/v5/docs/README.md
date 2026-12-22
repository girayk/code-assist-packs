# express pack (v5)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the [`express`](https://www.npmjs.com/package/express)
web framework, pinned to **express 5.3.0** (upstream `expressjs/express` commit
`cf6722bf89a86905281d9160b6482e08166b5ef0`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source (and, where
one exists, the paired upstream rejection test) verified against the upstream
repository at that commit; every best practice cites official Express
documentation. See [evidence.md](evidence.md) for the rule ledger and the
engine-gap list, and [sdk-contracts.md](sdk-contracts.md) for the full
engine-independent contract inventory.

## Deterministic rules (22: 16 blocking, 6 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| EXPRESS-001 | `express.static()` arg 0 | yes | Root path is required (passed to `serve-static`). |
| EXPRESS-002 | manifest `engines.node` | no | Consumer Node range must overlap `>= 18`. |
| EXPRESS-003 | instance `app.del` | no | `app.del()` was removed in Express 5; use `app.delete()`. |
| EXPRESS-004 | instance `app.engine(ext, cb)` arg 1 | yes | Engine callback must be a function. |
| EXPRESS-005 | instance `app.use()` arg 0 | yes | A call without a second argument needs a middleware; a missing, `undefined` or `null` first argument throws. |
| EXPRESS-006 | call `express.query()` | no | `express.query()` middleware export was removed. |
| EXPRESS-007 | instance `res.status(code)` arg 0 | yes | Integer status code in `100..999`. |
| EXPRESS-008 | instance `res.sendfile` | no | Lowercase alias was removed; use `res.sendFile()`. |
| EXPRESS-009 | instance `req.acceptsCharset/Encoding/Language` | no | Singular aliases were removed; use the plural forms. |
| EXPRESS-010 | instance `app.set('etag', v)` | yes | Only `'weak'`, `'strong'`, boolean or function. |
| EXPRESS-011 | instance `app.set('query parser', v)` | yes | Only `'simple'`, `'extended'`, boolean or function. |
| EXPRESS-012 | instance `res.vary(field)` arg 0 | yes | A field argument is required. |
| EXPRESS-013 | instance `res.set/header('Content-Type', v)` arg 1 | yes | An array throws; every other value is accepted. |
| EXPRESS-014 | instance `res.sendFile(path)` arg 0 | yes | Path must be a non-empty string. |
| EXPRESS-015 | instance `req.get/header(name)` arg 0 | yes | Header name must be a non-empty string. |
| EXPRESS-016 | instance `app.param(fn)` | yes | Legacy one-argument signature was removed in Express 5. |
| EXPRESS-017 | call `express.json/urlencoded/text/raw` option `verify` | yes | A truthy `verify` must be a function. |
| EXPRESS-018 | call `express.urlencoded` option `parameterLimit` | yes | `parameterLimit` must be a number of at least 1; numeric text is accepted. |
| EXPRESS-019 | call `express.static` option `setHeaders` | yes | A truthy `setHeaders` must be a function. |
| EXPRESS-020 | instance `res.cookie(..., { signed: true })` | no | Requires `cookieParser(secret)`; gated on a missing `cookie-parser` dependency. |
| EXPRESS-021 | instance `res.sendFile(relativePath)` | yes | A path that is relative on POSIX and on Windows throws without `options.root`. |
| EXPRESS-022 | instance `app.METHOD(path, handler)` arg 1 | yes | The handler must be a function (or an array of handlers). |

The complete, engine-independent set of 54 contracts and breaking changes is
catalogued in [sdk-contracts.md](sdk-contracts.md), including the five engine
gaps that the current AST engine cannot express without false positives.

## Best practices (31 across 7 topics)

`core` renders inline in `guides/express.md`; the other topics render as
`guides/express/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code
patterns, a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 4 | Feature routers, middleware-stack composition, explicit app settings, the v5 req/res contract. |
| middleware-ordering | 4 | Parsers before auth/routes, `next()` discipline, `next('route')` scope, 404 then four-argument error handler. |
| routing-and-v5-paths | 5 | Named wildcards, brace optional syntax, null-prototype `req.params`, `param()` signatures, `app.get` getter vs route. |
| error-handling | 6 | Promise-rejection forwarding, four-argument error middleware, status/code normalisation, explicit 404s, body-parser failures, stream/event errors. |
| security-and-proxies | 5 | `trust proxy` topology, `helmet` + `x-powered-by`, cookie hardening, `NODE_ENV=production` + audits, input validation. |
| body-parsing-and-webhooks | 3 | Per-route parser limits, raw-body webhook verification, `extended: false` default. |
| performance-and-shutdown | 4 | Single-layer compression, one process per core, `SIGTERM` graceful shutdown, client-disconnect cancellation. |

## SDK & API contract inventory

[sdk-contracts.md](sdk-contracts.md) lists 54 real static/runtime/API contracts
and breaking changes of the Express 5 line with real code patterns, failure
severity and pinned permalinks — independent of current engine support.

## Reading the guide

With `documentation: true` (the default), a bound consumer must `Read` the
complete `guides/express.md` before editing source files. Read the relevant
`guides/express/<topic>.md` before working in that area.
