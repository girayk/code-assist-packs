# next-auth pack (v4)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for NextAuth.js, pinned to **next-auth 4.24.15**
(upstream `nextauthjs/next-auth` commit
`d857eec560fb99c8b18d3b22a2693b849a62d1c3`, package directory
`packages/next-auth`).

Scope is strictly the **v4** API: `NextAuth(options)`, `getServerSession`,
`getToken` from `next-auth/jwt`, `withAuth` from `next-auth/middleware`, the
`next-auth/react` client helpers and the v4 options surface. v3 legacy pages and
Auth.js v5 (`next-auth@5`, the `auth()` helper, `handlers`) are out of scope
except where v4 removes or renames something from v3.

The published `packages/next-auth/package.json` declares **no** `engines` field,
so this pack ships no Node.js engine rule — see
[sdk-contracts.md](sdk-contracts.md) for the reasoning.

Every deterministic rule cites a pinned `blob/d857eec5…` source verified against
the upstream repository at that commit; every best practice cites the v4
documentation under `next-auth.js.org`, a pinned source file, or both. See [evidence.md](evidence.md) for the
rule ledger, the smoke-fixture table and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory (42 rows).

## Deterministic rules (8: 4 blocking, 4 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| NEXTAUTH-001 | import `next-auth/client` | yes | The v4 client subpath is `next-auth/react`; `next-auth/client` was renamed and the exports map has no `./client` entry. |
| NEXTAUTH-002 | call `NextAuth(options)` field `providers` | yes | Without a `providers` array every auth request fails in `assertConfig` with `options.providers is not iterable`. |
| NEXTAUTH-003 | call `getToken(params)` field `req` | yes | `getToken()` throws `Must pass \`req\` to JWT getToken()` without a request. |
| NEXTAUTH-004 | call `getToken` (un-awaited) | no | `getToken()` is async; the discarded promise is always truthy. |
| NEXTAUTH-005 | call `getServerSession` (un-awaited) | no | `getServerSession()` is async and returns `Promise<Session \| null>`. |
| NEXTAUTH-006 | call `unstable_getServerSession` | no | Deprecated: renamed to `getServerSession`, warns outside production. |
| NEXTAUTH-007 | call `encode` field `secret` | yes | `encode()` derives the key from `params.secret` with no env fallback and throws without it. `decode()` is not covered: it returns `null` when there is no token. |
| NEXTAUTH-008 | call `encode`/`decode` (un-awaited) | no | Both helpers are async and return promises. |

The four blocking rules report code that always fails with 4.24.15; each failure
was reproduced with the real package. The other four are advisory, because the
reported code still runs. NEXTAUTH-001 assumes that
no alias in tsconfig or the bundler maps `next-auth/client` to another file.

## Best practices (40 across 8 topics)

`core` renders inline in `guides/next-auth.md`; the other topics render as
`guides/next-auth/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, code patterns, a
`checklist` and a runnable `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | The `/api/auth/[...nextauth]` endpoint in both routers, the required `providers` array, one shared options module, `next-auth/react` imports, secret generation. |
| configuration-and-secret | 5 | `secret` / `NEXTAUTH_SECRET` in production, `NEXTAUTH_URL`, implicit env lookups, debug logging, custom `pages`. |
| providers-and-oauth | 5 | Environment-sourced client secrets, `allowDangerousEmailAccountLinking`, Credentials constraints, the Email provider's database requirement, provider-specific options. |
| sessions-and-jwt | 5 | `session.strategy` default by adapter, `await getServerSession()`, `getToken()` with `req`, custom `jwt.decode` mirroring, the derived development secret. |
| callbacks-and-types | 5 | `jwt` vs `session` callback shapes, no secrets in the session, TypeScript module augmentation, `signIn`/`redirect`, `events`. |
| middleware-and-protection | 5 | Per-resource server checks, `withAuth` secret + jwt-only, `callbacks.authorized`, narrow matchers, the wrapper overload. |
| adapters-and-database | 5 | The four adapter models, keeping adapters off the Edge runtime, choosing jwt vs database, custom schema fields, published adapter packages. |
| security-and-deployment | 5 | Never exposing the secret, built-in CSRF and cookies, error-code handling, Node runtime and production env, integration testing. |
