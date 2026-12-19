# elysia

The [pack](../pack.json) pins [the npm release](https://registry.npmjs.org/elysia/1.4.33) at
[the upstream commit](https://github.com/elysiajs/elysia/commit/e3e1697659c4cd8a0559bdea91acb8da0987834b).

- Version: **1.4.33**
- Pinned SHA: `e3e1697659c4cd8a0559bdea91acb8da0987834b`

Elysia is an ergonomic, WinterTC-oriented HTTP framework built around a class instance whose
method chain carries runtime behaviour and TypeScript types together. Release 1.4.33 is a
security-hardening patch (its changelog lists GHSA advisories for generated handler/schema code,
signed-cookie decoding, request path handling and streamed responses), so the pack pins that
release and cites only files at that commit.

## What this pack verifies

The pack's selectors cover call-shape and removed-API contracts that fail at construction,
registration or serialisation time in Elysia 1.4.33.

| Rule | Status | What it checks |
| --- | --- | --- |
| ELYSIA-001 | Advisory (prohibit) | `Elysia` is an exported class; calling it without `new` throws a native `TypeError`. |
| ELYSIA-002 | Advisory | `sse({ retry })` must be a non-negative safe integer; a negative or fractional `retry` makes the payload throw `TypeError('SSE retry must be a non-negative safe integer')` when serialised. |
| ELYSIA-003 | Advisory | `signCookie(value, secret)` throws `TypeError('Secret key must be provided')` when `secret` is `null` or `undefined`. |
| ELYSIA-004 | Advisory | `new Elysia({ cookie: { sign: [...] } })` without a usable `cookie.secrets` throws `cookie secret must be defined` / `cookie secret can't be an empty string` at compile time. |
| ELYSIA-005 | **Blocking** (prohibit) | The removed `onResponse` lifecycle hook: Elysia 1.1 renamed it to `onAfterResponse` and the instance no longer defines `onResponse`, so `app.onResponse(...)` is a `TypeError`. Verified absent from `src/`. |
| ELYSIA-006 | Advisory | `as('plugin')` was removed in 1.2; `as()` only handles `'scoped'` and silently treats every other value as `'global'`. |
| ELYSIA-007 | Advisory | `replaceSchemaType(schema, { rootOnly: true, excludeRoot: true })` throws `Can't set both rootOnly and excludeRoot`. |
| ELYSIA-008 | Advisory | `replaceSchemaType(schema, { rootOnly: true, onlyFirst: 'object' })` throws `Can't set both rootOnly and onlyFirst`. |
| ELYSIA-009 | Advisory | `replaceSchemaType(schema, { rootOnly: true, untilObjectFound: true })` throws `Can't set both rootOnly and untilObjectFound`. |

ELYSIA-005 is the only blocking rule: it is a prohibition on a symbol that the upstream source no
longer defines, with no false-positive path. ELYSIA-001 and ELYSIA-006 are prohibitions whose
current behaviour is a native `TypeError` or a silent promotion, so they stay advisory; the
remaining rules are argument-contract checks whose throw sites are documented but not covered by a
dedicated upstream rejection test.

### No engine rule

Upstream publishes **no `engines` field** in `package.json` — only `dependencies` and
`peerDependencies` ([package.json](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/package.json#L191-L225)).
The pack therefore declares **no Node.js engine compatibility rule**; inventing one would contradict
the manifest. Runtime support is expressed by the selected adapter (Bun, Node via `@elysia/node`,
Cloudflare Workers, Deno) rather than by an engine range. The peer ranges that do exist are
`typescript >= 5.0.0`, `@sinclair/typebox >= 0.34.0 < 1`, `exact-mirror >= 0.2.9 < 1`,
`openapi-types >= 12.0.0`, `file-type >= 20.0.0` and optional `@types/bun`.

## Best practices

`bestPractices` ships 35 entries across 7 topics. The release guide renders the `core` entries
inline and links the remaining topics as separate guides named `elysia/<topic>.md`:

- `core` (6) — construction, method chaining, controller/service split, schema-first types, testing, version and peer pinning
- `lifecycle-and-scoping` (6) — hook ordering, short-circuits, `derive` vs `resolve`, `as` scope, removed `onResponse` and `as('plugin')`
- `plugins-and-deduplication` (6) — plugin `name`/`seed` deduplication, dependency scope, `guard()`, plugin factories, macros
- `validation-and-typebox` (5) — route schemas and coercion, `replaceSchemaType` option exclusivity, reference models, response schemas, body parsers
- `error-handling` (4) — `onError` mapping, returning `status()`, custom error classes, validation detail and production redaction
- `eden-and-types` (4) — exporting the app type, Eden Treaty, narrowing `{ data, error }`, keeping the server type narrow
- `security-and-deployment` (4) — cookie signing secrets, SSE payload constraints, production redaction and server limits, runtime adapters and build artefacts

## Further reading

- [Release evidence and scope examples](evidence.md) — per-rule evidence, deferred candidates, skipped omissions.
- [SDK contracts](sdk-contracts.md) — engine-independent inventory of throw sites, lifecycle order, deduplication, cookie/SSE constraints, removed APIs and option contracts for 1.4.33.
