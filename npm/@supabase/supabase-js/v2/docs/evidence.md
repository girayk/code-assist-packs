# @supabase/supabase-js v2 evidence ledger

Pinned release: **@supabase/supabase-js 2.120.1**. Upstream:
`supabase/supabase-js` @ `89a9ba91d9a428db76e763c4b14c0a0991ad6dd4`. The package
lives at `packages/core/supabase-js` in that monorepo; the aggregated libraries
(`auth-js`, `postgrest-js`, `storage-js`, `functions-js`, `realtime-js`) live
beside it and are what most contracts actually come from. All `blob/<SHA>` URLs
below were checked against a clone at that exact commit; line anchors are within
the cited file's length. All `supabase.com/docs` URLs are archived official pages,
cited verbatim as the page's frontmatter `url:`.

## Deterministic rule evidence

| Rule | Status | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- | --- |
| SUPABASE-001 | Advisory | `packages/core/supabase-js/package.json#L174-L176` (`engines.node: ">=22.0.0"`) | — (manifest requirement) | The release declares Node.js 22+; `src/index.ts#L102-L108` also warns at import time on Node ≤ 20. On Node 20.20.2 `createClient()` throws `Node.js detected but native WebSocket not found.` unless `realtime.transport` is set. |
| SUPABASE-002 | Reproduced | `packages/core/supabase-js/src/lib/helpers.ts#L253-L268` (`validateSupabaseUrl`) | `packages/core/supabase-js/test/unit/SupabaseClient.test.ts#L56-L71` | Empty/whitespace URL throws `supabaseUrl is required.`; a non-http(s) scheme (`postgresql://`, `http:/localhost`) throws `Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.`; an unparseable URL (`http://[invalid`) throws `Invalid supabaseUrl: Provided URL is malformed.` The rule reports only an empty or missing URL and values that are not strings; blank strings, wrong schemes and malformed URLs are not reported. |
| SUPABASE-003 | Reproduced | `packages/core/supabase-js/src/SupabaseClient.ts#L323-L324` | `packages/core/supabase-js/test/unit/SupabaseClient.test.ts#L28-L31` | Falsy key throws `supabaseKey is required.`; the key check runs *after* URL validation. |
| SUPABASE-004 | Reproduced | Same as SUPABASE-002 (`validateSupabaseUrl` is called from the constructor, `SupabaseClient.ts#L323`) | `SupabaseClient.test.ts#L56-L71` | `new SupabaseClient(url, key)` validates the URL identically; `createClient` is a thin wrapper (`src/index.ts#L49-L72`) around `new SupabaseClient(...)`. |
| SUPABASE-005 | Reproduced | Same as SUPABASE-003 (`SupabaseClient.ts#L323-L324`) | `SupabaseClient.test.ts#L28-L31` | `new SupabaseClient(url, key)` rejects an empty key with the same message. |
| SUPABASE-006 | Advisory | `packages/core/supabase-js/src/lib/helpers.ts#L35-L53` (`checkTopLevelSchemaOption`) | `packages/core/supabase-js/test/unit/helpers.test.ts#L61-L85` (`is silent for undefined, empty, and non-object options`; `is silent when a top-level schema is explicitly undefined`; `warns, but does not throw, for a top-level schema`; `warns only once per process`) | A top-level `schema` on the options object is not part of the options shape; the SDK logs a one-time `console.warn` and queries keep using the default schema. It never throws. |

Supporting evidence already attached to the pack (`evidence` array): the
`validateSupabaseUrl` call site (`SupabaseClient.ts#L318-L325`), the `accessToken`
Proxy (`SupabaseClient.ts#L350-L368`, test `#L10-L20`), the API-key format check
(`src/lib/fetch.ts#L41-L63`) and the test that asserts it never throws
(`SupabaseClient.test.ts#L33-L54`).

### Why SUPABASE-006 is advisory

`checkTopLevelSchemaOption` is a warning-only path, not a validation error:
`helpers.ts#L35-L53` returns early for non-objects, `null`, a missing `schema`
key and `schema: undefined`, sets a module-level `warnedTopLevelSchema` flag and
calls `console.warn`. The test asserts `expect(() => ...).not.toThrow()`. Because
nothing is rejected at runtime, the rule must not block a build on its own — the
cost of the mistake is silently querying `public` instead of the intended schema,
which is a correctness bug worth a warning, not a hard failure. It is also
deliberately once-per-process, so a repeated occurrence is not a repeated signal.
Making it blocking would turn a code path that runs fine into a failing build,
which is exactly the false-positive class this pack avoids.

## Synthetic examples (smoke harness)

Cases from the pack's deterministic smoke suite; every case is a complete
`analyze()` run against this pack and the observed rule-id set matched the
expected set exactly.

| Case | Snippet | Expected | Observed |
| --- | --- | --- | --- |
| empty url | `createClient('', 'sb_publishable_abc')` | `SUPABASE-002` | `["SUPABASE-002"]` PASS |
| non-http url (throws, not reported) | `createClient('postgresql://user:pw@db.test:5432/postgres', 'sb_publishable_abc')` | — (missed case) | `[]` PASS |
| empty key | `createClient('https://xyz.supabase.co', '')` | `SUPABASE-003` | `["SUPABASE-003"]` PASS |
| valid client | `createClient('https://xyz.supabase.co', 'sb_publishable_abc')` | — (clean) | `[]` PASS |
| opaque vars | `const url = process.env.SUPABASE_URL as string; createClient(url, key)` | — (clean) | `[]` PASS |
| new client empty url | `new SupabaseClient('', 'sb_publishable_abc')` | `SUPABASE-004` | `["SUPABASE-004"]` PASS |
| new client empty key | `new SupabaseClient('https://xyz.supabase.co', '')` | `SUPABASE-005` | `["SUPABASE-005"]` PASS |
| top-level schema | `createClient('https://xyz.supabase.co', 'sb_publishable_abc', { schema: 'myschema' })` | `SUPABASE-006` | `["SUPABASE-006"]` PASS |
| nested db schema | `createClient('https://xyz.supabase.co', 'sb_publishable_abc', { db: { schema: 'myschema' } })` | — (clean) | `[]` PASS |
| engines 18.x | `package.json#engines.node = "18.x"` | `SUPABASE-001` | `["SUPABASE-001"]` PASS |
| engines ≥22.14 | `package.json#engines.node = ">=22.14"` | — (clean) | `[]` PASS |

Total: 11 cases, 0 failed.

### Valid-in-source neighbours probed on top of the smoke suite

These are not in the smoke file, but each was run against the same pack to make
sure the shipped rules do not false-positive on documented, working code:

| Snippet | Runtime truth | Observed |
| --- | --- | --- |
| `createClient('  https://xyz.supabase.co  ', 'k')` | valid — `validateSupabaseUrl` trims the URL (`helpers.ts#L254`) | `[]` |
| `createClient('http://user:pass@localhost:54321', 'k')` | valid — asserted in `SupabaseClient.test.ts#L69-L70` | `[]` |
| `createClient(\`https://xyz.supabase.co\`, 'k')` | valid — a template literal is a real string | `[]` |
| `createClient(url, key, { global: { clientInfo: { runtime: 'x' } } })` | throws at runtime (`helpers.ts#L141-L145`) | `[]` (no rule yet — see Engine Gaps) |

## Best-practice source verification

Every `source`/`sources` URL in `bestPractices` is either a pinned blob permalink
(verified against the clone) or the verbatim `url:` of an archived official page.
Claims were read out of the archived page text, not assumed from the URL.

| Claim used by best practices | Verified archived page |
| --- | --- |
| `sb_publishable_…` replaces `anon`; `sb_secret_…` replaces `service_role`; secret keys return 401 from a browser; legacy keys deprecated early 2027; `pg_net` must send `apikey` | `guides/getting-started/migrating-to-new-api-keys` |
| `SUPABASE_PUBLISHABLE_KEYS` / `SUPABASE_SECRET_KEYS` are JSON keyed by name in Edge Functions | `guides/getting-started/migrating-to-new-api-keys`, `guides/functions/secrets` |
| Failed requests return `{ data, error }` instead of throwing; `error.hint` can hold the fix; branch on `error.code` | `guides/api/handling-errors-in-supabase-js` |
| PostgREST/Postgres codes (`23505`, `42501`, `PGRST106`, `PGRST108`, `PGRST116`, `PGRST301`) | `guides/api/rest/postgrest-error-codes` |
| Built-in retries: GET/HEAD/OPTIONS only, 503/520 + network, `.rpc()` is POST so not retried, `{ get: true }`, `db.retry: false`, `abortSignal(AbortSignal.timeout(...))` | `guides/api/automatic-retries-in-supabase-js` |
| `db: { schema }` vs `.schema()`, exposed schemas, second generic for typed clients | `guides/api/using-custom-schemas` |
| Grants and RLS are separate controls; revoking default grants; bundle grants with RLS in the migration | `guides/api/securing-your-api` |
| RLS default-deny, `to authenticated`, `(select auth.uid())` initPlan, UPDATE needs a SELECT policy, `auth.uid() is null` danger, `user_metadata` caution, `security definer` in exposed schema | `guides/database/postgres/row-level-security` |
| Index the policy filter columns; `Rows Removed by Filter` signal | `guides/database/postgres/row-level-security-performance` |
| pgTAP RLS testing (`set local role`, `request.jwt.claims`) | `guides/database/postgres/testing-row-level-security`, `guides/local-development/testing/pgtap-extended` |
| Views need `with (security_invoker = true)`; `auth.users` is not readable by API roles | `guides/database/views` |
| Foreign-key embedding, left-join default, `!inner`, `alias:`, `!foreign_key` | `guides/database/joins-and-nesting` |
| `.limit(20)`, `.order()`, `.or()` translations from SQL | `guides/api/sql-to-api` |
| Types generated from the schema, `createClient<Database>()` | `guides/api/rest/generating-types` |
| `getClaims()` vs `getUser()` vs `getSession()`; `@supabase/ssr` `getAll`/`setAll`; do not run code between `createServerClient` and `getClaims()`; return the `supabaseResponse`; Server Component `setAll` try/catch; `proxy.ts` on Next.js 16 vs `middleware.ts`; cache headers from `setAll` | `guides/auth/server-side/creating-a-client` |
| Session revocation is only detected by `getUser()`; `getClaims()` verifies signature/expiry; `@supabase/ssr` v0.10.0 passes cache headers | `guides/auth/server-side/advanced-guide` |
| Choose `@supabase/ssr` (cookies) vs `@supabase/server` (Bearer) vs supabase-js | `guides/auth/choosing-a-server-package`, `guides/auth/server-side` |
| Access tokens 5 min–1 h, single-use refresh tokens, 10-second reuse interval, parent-token exception, `autoRefreshToken` default | `guides/auth/sessions` |
| `flowType: 'pkce'`, `detectSessionInUrl`, `exchangeCodeForSession(code, { flowId })`, `sb_flow_id` with `experimental.appendPkceFlowIdToRedirects` | `guides/auth/sessions/pkce-flow` |
| `signOut` scopes (`global` default, `local`, `others`), revoked access tokens valid until `exp` | `guides/auth/signout` |
| JWT claims: `role`, `aal` (`aal1`/`aal2`), `session_id`, `is_anonymous`, `app_metadata` vs `user_metadata` | `guides/auth/jwt-fields` |
| MFA `enroll` → `challenge` → `verify`, AAL2 | `guides/auth/auth-mfa/totp` |
| Anonymous users are `authenticated`; `is_anonymous` claim; 30 req/h rate limit; Next.js static-rendering caution | `guides/auth/auth-anonymous` |
| `supabase.auth.admin.*` needs the secret key; `inviteUserByEmail`; `admin.getUserById()` | `guides/auth/users` |
| Custom Access Token Hook injecting `user_role`; missing grants ⇒ `Error running hook URI`; hook not enabled ⇒ no claim | `guides/auth/auth-hooks/custom-access-token-hook`, `guides/api/custom-claims-and-role-based-access-control-rbac` |
| Realtime Authorization via RLS on `realtime.messages`, `realtime.topic()`, `extension`, `private: true`, "Allow public access", `alter table realtime.messages` fails with 42501 | `guides/realtime/authorization` |
| Postgres Changes needs the `supabase_realtime` publication, an `authenticated` policy, `replica identity full`; DELETE not RLS-filtered | `guides/realtime/postgres-changes`, `guides/realtime/subscribing-to-database-changes` |
| Channel/connection/payload limits (100 channels, 10 presence keys, 256 KB Free / 3 MB Pro broadcast, 1,024 KB changes) | `guides/realtime/limits` |
| Broadcast and Presence authorization models | `guides/realtime/broadcast`, `guides/realtime/presence`, `guides/realtime/getting_started` |
| Storage: policies on `storage.objects`, private by default, public bucket serves without policies, listing via a whole-bucket `select` policy, `allow_only_operation()` / `allow_any_operation()` | `guides/storage/security/access-control`, `guides/storage/buckets/fundamentals`, `guides/storage/security/permissions` |
| Uploads: `contentType`, `upsert: true`, signed-URL `upsert`, `x-upsert`, "The resource already exists" | `guides/storage/uploads/standard-uploads` |
| File limits: 50 MB Free global, up to 500 GB Pro+, per-bucket limits | `guides/storage/uploads/file-limits`, `guides/storage/uploads/resumable-uploads` |
| Image transformations via `transform`, Pro plan and above, options frozen in the signed token | `guides/storage/serving/image-transformations` |
| Storage error codes (the SDK error has `status`, `statusCode` and `code`) | `guides/storage/debugging/error-codes` |
| Edge Function auth headers: `apikey` vs `Authorization`, new keys are not JWTs, `verify_jwt` per function and its acceptance of API keys | `guides/functions/auth-headers`, `guides/functions/auth` |
| New keys as Bearer can be rejected with `Invalid JWT` | `guides/getting-started/migrating-to-new-api-keys` |
| `FunctionsHttpError` / `FunctionsRelayError` / `FunctionsFetchError` and `error.context.json()` | `guides/functions/error-handling` |
| `corsHeaders` import and OPTIONS preflight | `guides/functions/cors` |
| Secrets: `Deno.env.get`, `SUPABASE_` prefix reserved, 100 secrets, 256-char names, 48 KiB | `guides/functions/secrets` |
| Edge Function limits (256 MB, 2 s CPU, 150 s Free / 400 s Pro wall clock, 150 s idle, 20 MB / 5 MB bundle, 30 recursive calls) and `EdgeRuntime.waitUntil` | `guides/functions/limits`, `guides/functions/background-tasks` |
| Production checklist: RLS on every table, RLS on replicated tables | `guides/security/production-checklist` |

## Engine Gaps / Deferred

Real contracts from [sdk-contracts.md](sdk-contracts.md) that the current engine
cannot express cleanly. Each gap below was confirmed by running the pack through
`.build/engine.js` with the snippet in the last column; the observed output is
reproduced so the gap can be re-checked. Gaps 1, 3, 5 and 6 were checked again with the current engine. `require()` is no longer a gap: `const { createClient } = require('@supabase/supabase-js')` is resolved.

| # | Contract | Why the engine cannot express it cleanly | Evidence |
| --- | --- | --- | --- |
| 1 | `global.clientInfo` invalid/reserved keys and empty values throw (`helpers.ts#L136-L153`) | `checks[].fields` is a flat list of key names at one object level (`src/pack.ts`, `fields: z.array(word).min(1).max(64)`), so the nested shape `global.clientInfo.<key>` cannot be declared, and a reserved-key list would need one entry per key. | probe `createClient(url, key, { global: { clientInfo: { runtime: 'x' } } })` → `[]` |
| 3 | Dynamic import: `const { createClient } = await import('@supabase/supabase-js')` | The binding is not resolved to the package namespace. | probe `dynamic import` → `[]` |
| 4 | `accessToken` mode: every `supabase.auth.*` access throws (`SupabaseClient.ts#L356-L368`) | Requires linking the object literal of argument 2 of one call to the property accesses on the returned binding in later statements — cross-statement data flow the argument-contract model does not perform. | probe `clientInfo`-style object at arg 2 is understood, but no auth-property resolution exists; `s.from('t')` → `[]` |
| 5 | PostgREST / Realtime / Storage / Functions contracts (sdk-contracts rows 33–54) | They hang off instance receivers and fluent chains: `supabase.from(...).select().single()`, `supabase.storage.from(b).upload(...)`, `supabase.channel(n).subscribe()`, `supabase.functions.invoke(...)`. The engine does not follow call results or property-access receivers. | probe `const s = createClient(...); s.from('t')` → `[]` |
| 6 | Top-level `schema` passed through a variable (`const o = { schema: 'x' }`) | Works today (the engine resolves the binding), but the same shape for `global.clientInfo` does not — the gap is the nesting depth, not the indirection. | probe `options var with top-level schema` → `["SUPABASE-006"]` |
| 7 | Warn-only paths: unknown `sb_` key subtype (`fetch.ts#L52-L66`), `getSession()` on the server (`GoTrueClient.ts#L3134-L3142`), `tracePropagation` without the tracing runtime (`fetch.ts#L161-L172`), Node ≤ 20 import warning (`index.ts#L102-L108`) | These log and continue. A blocking rule would fail working code, so they are documented as contracts and best practices instead. | Only an advisory rule would fit, as for SUPABASE-006; `test/unit/SupabaseClient.test.ts#L33-L54` asserts no throw |
| 8 | `tracePropagation: true` requires `@supabase/supabase-js/tracing` to be imported at the entry point | Requires cross-file knowledge of the app entry point, which a per-file selector cannot see. | `src/lib/fetch.ts#L161-L172` |
| 9 | `getUser()` returns `AuthSessionMissingError` unless a custom `Authorization` header was set | Depends on whether an object literal inside `global.headers` contains an `authorization` key — the same nested-shape limitation as #1. | `packages/core/auth-js/src/GoTrueClient.ts#L3264-L3266` |
| 10 | `db.schema` must be a schema exposed in the project API settings (`PGRST106`) | The exposed-schema list lives in project configuration, not in the repository being scanned. | `guides/api/using-custom-schemas`, `guides/api/rest/postgrest-error-codes` |

### Verified contracts delivered as best practices only

- **RLS / policy contracts** (`SUPABASE-BP-015` … `SUPABASE-BP-021`): SQL and
  dashboard configuration, not JavaScript call sites. The engine has no SQL
  surface, so these are guidance plus evidence links.
- **Row-level result semantics of `.single()` / `.maybeSingle()`
  (`SUPABASE-BP-023`)**: the failure is a server `406`/`PGRST116` or a
  client-synthesised error (`PostgrestBuilder.ts#L420-L438`), not a thrown
  exception at a call site, and the receiver chain is unresolved (Gap #5).
- **New-format API keys and Edge Function headers (`SUPABASE-BP-047`)**:
  behaviour depends on which header the SDK chooses at request time
  (`src/lib/fetch.ts#L87-L105`); there is no static misuse shape to match.
- **Node.js ≥ 22 (`SUPABASE-BP-005`)**: the manifest rule SUPABASE-001 already
  covers the engine range; the best practice adds the import-time warning, the
  global `fetch` and `WebSocket` requirements and the supported-runtime list.
