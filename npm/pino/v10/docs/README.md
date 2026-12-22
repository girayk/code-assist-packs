# pino pack (v10)

Deterministic checks, production best practices, and an engine-independent
SDK/API contract inventory for `pino`, pinned to **pino 10.4.0** (upstream
`pinojs/pino` commit `b29dbe97820630e7128e464c50263b427965ec99`, resolved from
npm `gitHead` and verified against GitHub).

`pino` 10 publishes no `engines` field in its `package.json`, so this pack has
no manifest compatibility rule. Every deterministic check is an option,
argument or export contract verified against the pinned `pino.js` / `lib/**`
sources and, where one exists, the paired upstream rejection test. Every rule
was also run with the real package, in Node.js and in a browser bundle. See
[evidence.md](evidence.md) for the rule ledger, the smoke-test matrix and the
engine-gap list, and [sdk-contracts.md](sdk-contracts.md) for the full
engine-independent contract inventory.

## Deterministic rules (11: 5 blocking, 6 advisory)

`pino` also has a browser build (the `browser` field of its `package.json`). It
ignores several options that the Node.js build rejects, and one file can run in
both. A rule whose code runs in the browser build is therefore advisory.

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| PINO-001 | call `pino(...)` option `prettyPrint` | no | In Node.js a truthy `prettyPrint` throws `prettyPrint option is no longer supported…`; the option was replaced by the `pino-pretty` transport. |
| PINO-002 | call `pino(...)` option `useOnlyCustomLevels` | no | In Node.js `useOnlyCustomLevels: true` without `customLevels` throws `customLevels is required if useOnlyCustomLevels is set true`. |
| PINO-003 | call `pino(options, destination)` | no | A `transport` option combined with a destination argument is rejected for string destinations and silently drops stream destinations. |
| PINO-004 | call `pino.final(...)` | yes | `pino.final` was removed in pino 8 and is absent from the 10.4.0 exports. |
| PINO-005 | call `pino.extreme(...)` | yes | `pino.extreme` was removed and is absent from the 10.4.0 exports. |
| PINO-006 | call `pino.transport({ target, targets })` | yes | Passing both `target` and `targets` throws `only one of target or targets can be specified`. |
| PINO-007 | call `pino({ transport: { target, targets } })` | no | In Node.js the inline `transport` option goes through the same check and throws the same error. |
| PINO-008 | instance `logger.child()` argument 0 | yes | `child()` without a bindings object throws `missing bindings for child Pino`. |
| PINO-009 | call `pino(...)` option `mixin` | no | In Node.js a truthy non-function `mixin` throws `Unknown mixin type "<type>" - expected "function"`. |
| PINO-010 | call `pino(...)` option `levelComparison` | no | In Node.js anything other than `'ASC'`, `'DESC'` or a function throws `Levels comparison should be one of "ASC", "DESC" or "function" type`. |
| PINO-011 | call `pino(...)` option `redact.paths` | yes | `redact.paths` that is not an array throws `pino – redact must contain an array of strings`. |

The complete, engine-independent inventory of 60 catalogued rows (entry points,
option contracts, runtime throws, transport and browser behaviour) is in
[sdk-contracts.md](sdk-contracts.md), including the engine gaps that the current
AST engine cannot express without false positives.

## Best practices (22 across 4 topics)

`core` renders inline in `guides/pino.md`; the other three topics render as
`guides/pino/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry gives concrete API names, defaults, a `checklist` and a short
`example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | Logger creation and destination forms, `level`/`isLevelEnabled`, custom levels, the `err` serializer, untrusted data in record keys. |
| transports-and-v10 | 7 | Worker-thread transports, `target`/`targets`/`pipeline`, two-gate level filtering, async startup and flush, fatal transport errors, `pino.destination` vs `pino/file`, `pino-pretty`. |
| redaction-and-serializers | 5 | Static `redact` configuration, path syntax and wildcard cost, total serializers and child-binding serialization, `timestamp`/`stdTimeFunctions`, `nestedKey`. |
| child-loggers-and-performance | 5 | Child loggers for static context, `child(bindings, options)` rules, `formatters` with multiple targets, stdout fast path and async vs sync destinations, message conflicts and `hooks`. |

## Scope boundaries

- Framework integration (Express/Fastify/Nest/Hono request logging) is covered
  by those frameworks' own packs; this pack only documents `pino`'s own API.
- Transports published by third parties (`pino-syslog`, `pino-loki`, …) are
  referenced by name only where the pino documentation does so.
- Log rotation tooling (`logrotate`) is an operational concern; the pack only
  documents `pino.destination#reopen()`.
