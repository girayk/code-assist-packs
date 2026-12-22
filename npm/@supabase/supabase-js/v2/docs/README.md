# @supabase/supabase-js pack (v2)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for
[`@supabase/supabase-js`](https://www.npmjs.com/package/@supabase/supabase-js),
pinned to **@supabase/supabase-js 2.120.1** (upstream `supabase/supabase-js`
commit `89a9ba91d9a428db76e763c4b14c0a0991ad6dd4`). The package lives at
`packages/core/supabase-js` inside that monorepo; the aggregated libraries
(`@supabase/auth-js`, `@supabase/postgrest-js`, `@supabase/storage-js`,
`@supabase/functions-js`, `@supabase/realtime-js`) live beside it under
`packages/core/`, and that is where most of the runtime contracts come from.

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository; every best practice cites either a pinned blob
permalink or an official Supabase docs page archived with the pack. See
[evidence.md](evidence.md) for the rule ledger, the smoke-example results and
Engine Gaps, and [sdk-contracts.md](sdk-contracts.md) for the full
engine-independent contract inventory.

## Deterministic rules (6: 4 blocking, 2 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| SUPABASE-001 | manifest `engines.node` | advisory | Consumer Node engine range must overlap `>=22.0.0` (`package.json#L174-L176`; on Node 20 the SDK also warns at import time and `createClient()` throws, because there is no global `WebSocket`). |
| SUPABASE-002 | `createClient()` arg 0 | yes | URL must be a non-empty string: an empty or missing URL throws `supabaseUrl is required.`, another type throws a `TypeError`. A non-http(s) scheme also throws, but the rule does not report it. |
| SUPABASE-003 | `createClient()` arg 1 | yes | Key must be a non-empty string; a falsy key throws `supabaseKey is required.`, another type throws a `TypeError`. |
| SUPABASE-004 | `new SupabaseClient()` arg 0 | yes | Same URL validation as SUPABASE-002, reached through the constructor. |
| SUPABASE-005 | `new SupabaseClient()` arg 1 | yes | Same key validation as SUPABASE-003, reached through the constructor. |
| SUPABASE-006 | `createClient()` arg 2 | advisory | A top-level `schema` option is ignored and only logs a one-time warning; use `db: { schema: 'myschema' }`. |

The full engine-independent set of 63 SDK/API contracts is catalogued in
[sdk-contracts.md](sdk-contracts.md).

## Best practices (52 across 8 topics)

`core` renders inline in `guides/supabase-js.md`; the other topics render as
`guides/supabase-js/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives exact API names, exact option names, exact
error messages and codes, SQL policy shapes where relevant, a `checklist`, and a
short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 6 | Secret vs publishable key boundary, `{ data, error }` handling, RLS on every exposed table, one client per runtime, Node ≥ 22 with native fetch and WebSocket, generated `Database` types. |
| auth-and-sessions | 8 | `getClaims()`/`getUser()` vs `getSession()`, `signOut({ scope })` semantics, refresh-token rotation and reuse detection, PKCE flow, the `accessToken` Proxy, MFA → `aal2`, anonymous sign-ins, Auth Admin API on the server. |
| rls-and-security | 7 | Per-operation policies and the UPDATE/SELECT dependency, `(select auth.uid())` + indexes, `to authenticated` and the `auth.uid() is null` trap, `app_metadata`/custom-claims authorization, `security_invoker` views, `security definer` schemas, pgTAP tests. |
| database-queries | 8 | `.select()` after writes, `.single()` vs `.maybeSingle()`, the `count` option, `.range()` pagination, foreign-key embedding with `!inner`, what the built-in retries cover, `db.schema`/.schema(), timeouts and the 8000-char URL limit. |
| ssr-and-cookies | 6 | `@supabase/ssr` `getAll`/`setAll`, returning the response that `setAll` built plus its cache headers, no code between `createServerClient` and `getClaims()`, Server Component `setAll` failures, choosing the right auth call, one refresh path per request. |
| realtime | 6 | Private channels with RLS on `realtime.messages`, the `alter table realtime.messages` migration trap, Postgres Changes wiring (publication + policy + replica identity), `removeChannel`/`removeAllChannels` and the per-connection limits, `postgres_changes_options.wait`, token freshness on auth events. |
| storage | 5 | `storage.objects` policies and private vs public buckets, `contentType`/`upsert` on uploads, file-size limits and resumable uploads, image `transform` on Pro plans, object paths that must stay inside the bucket. |
| edge-functions | 6 | `apikey` vs `Authorization`, the three `Functions*Error` classes, `corsHeaders` from `@supabase/supabase-js/cors`, `Deno.env.get` secrets and the reserved `SUPABASE_` prefix, runtime limits with `EdgeRuntime.waitUntil`, per-function `verify_jwt`. |

## SDK & API contract inventory

[sdk-contracts.md](sdk-contracts.md) lists 63 real runtime contracts — throws,
warn-only paths, mutually exclusive options, resource lifecycles and documented
product contracts — with real code patterns, failure severity, and
pinned permalinks verified against the upstream repository at the pinned commit, independent of current engine support.

## Reading the guide

With `documentation: true` (the default), a bound consumer must `Read` the
complete `guides/supabase-js.md` before editing source files. Read the relevant
`guides/supabase-js/<topic>.md` before working in that area: `auth-and-sessions`
for anything touching `supabase.auth`, `rls-and-security` for SQL and policies,
`database-queries` for `.from()`/`.rpc()` calls, `ssr-and-cookies` for
`@supabase/ssr`, `realtime`, `storage` and `edge-functions` for their respective
clients.
