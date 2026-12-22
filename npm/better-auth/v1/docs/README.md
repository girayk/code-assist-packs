# better-auth pack (v1)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the [`better-auth`](https://www.npmjs.com/package/better-auth)
authentication framework, pinned to **better-auth 1.7.31** (upstream
`better-auth/better-auth` commit `4428f08025f4183537a6c29fc924d994a9f974a1`).
The published package lives in `packages/better-auth`; the sibling plugin and
adapter packages (`packages/core`, `packages/oauth-provider`, `packages/mcp`,
`packages/passkey`, `packages/sso`, `packages/scim`, `packages/api-key`,
`packages/stripe`, `packages/drizzle-adapter`, `packages/prisma-adapter`,
`packages/kysely-adapter`, `packages/mongo-adapter`, `packages/memory-adapter`,
`packages/redis-storage`, `packages/telemetry`, `packages/cimd`, …) ship from the
same repository and are versioned in lockstep with it.

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository at that commit; every best practice cites an
archived official documentation page (`https://better-auth.com/docs/**`) or a
pinned source permalink. See [evidence.md](evidence.md) for the rule ledger,
the synthetic smoke examples, the missing `engines` declaration, and Engine
Gaps, and [sdk-contracts.md](sdk-contracts.md) for the full engine-independent
contract inventory.

## Deterministic rules (7: 6 blocking, 1 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| BETTER-AUTH-001 | `better-auth/plugins` call prohibition | yes | `oidcProvider()` was removed from `better-auth/plugins` in 1.7 (absent from `src/plugins/index.ts`); replace it with `oauthProvider()` from `@better-auth/oauth-provider`. |
| BETTER-AUTH-002 | `better-auth/plugins` call prohibition | yes | `mcp()` moved out of `better-auth` to `@better-auth/mcp` in 1.7 and now composes with the `jwt()` plugin and `@better-auth/cimd`. |
| BETTER-AUTH-003 | call argument contract (arg 0 must not be missing or null) | yes | `betterAuth()`, `betterAuth(undefined)` and `betterAuth(null)` throw a `TypeError` at the call. |
| BETTER-AUTH-004 | call field check (`secret` must not equal the built-in literal) | advisory | The bundled `DEFAULT_SECRET` literal (`better-auth-secret-12345678901234567890`) throws `You are using the default secret…` when `NODE_ENV` is `production`; everywhere else the app runs with it. |
| BETTER-AUTH-005 | call field check (`secrets` must not be an empty list) | yes | `secrets: []` rejects with `` `secrets` array must contain at least one entry. ``. Missing and false-like values are valid. |
| BETTER-AUTH-006 | `better-auth/client/plugins` call prohibition | yes | `genericOAuthClient()` was removed in 1.7; use `signIn.social()` and `linkSocial()`. |
| BETTER-AUTH-007 | `better-auth/api` call prohibition | yes | `getIp` was renamed to `getIP` in 1.7. |

There is deliberately **no manifest `engines.node` rule**: neither the package
`manifest.json` nor `packages/better-auth/package.json` declares `engines.node`
at this pinned version, so no engine-range contract exists for the engine to
check (the `auth` CLI documentation mentions Node.js 22.12+ for the CLI only).

The full engine-independent set of 60 SDK/API contracts is catalogued in
[sdk-contracts.md](sdk-contracts.md).

## Best practices (49 across 8 topics)

`core` renders inline in `guides/better-auth.md`; the other seven topics render
as `guides/better-auth/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives exact option names, exact error codes and
error strings, exact env var names, concrete table/column names, a `checklist`,
and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 6 | Passing a complete options object to `betterAuth()`, keeping the server instance out of client bundles, lockstep `@better-auth/*` upgrades, the `emailAndPassword.enabled` gate, schema regeneration, deriving the acting user from the session. |
| configuration-and-env | 6 | `baseURL` as the server identity, the dynamic `baseURL` object plus `trustedProxyHeaders`, versioned secret rotation (`secrets` / `BETTER_AUTH_SECRETS`), generating the secret with `npx auth secret`, `logger`/`onAPIError`/`telemetry`, keeping `appName`/`basePath`/`cookiePrefix`/client `baseURL` consistent. |
| database-and-adapters | 6 | `better-auth/minimal` vs `better-auth` (Kysely), the four core tables plus `additionalFields` with `input: false`, the full `SecondaryStorage` interface (`increment`, `getAndDelete`), `advanced.database.joins` and Drizzle relations, ID strategy and timestamp column types, generated indexes and `defaultFindManyLimit`. |
| sessions-and-cookies | 6 | `expiresIn`/`updateAge`/`freshAge`/`deferSessionRefresh`, cookie-cache strategies and the revocation window, `jwt({ sessionCookieCache: true })` requiring `strategy: "jwt"`, secondary-storage session placement, cross-subdomain scope and Safari ITP, stateless sessions. |
| oauth-and-providers | 6 | The `…/callback/<provider>` URL contract, `(providerId, accountId)` identity and the `accountId`/`useAccountCookie` selectors, `user.validateUserInfo` before sign-in completes, account linking and `encryptOAuthTokens`, PKCE and the state cookie, providers without email and implicit sign-up gating. |
| plugins | 7 | Server+client plugin pairing (`nextCookies()` last), the split `@better-auth/*` plugin packages, `jwt()` startup throws and key rotation, two-factor enrolment (`enableTwoFactor` discriminated response, `trustDevice`, `ACCOUNT_TEMPORARILY_LOCKED`), organizations (`organizationHooks`, `createAccessControl`, teams), OTP/magic-link transports and `storeIdentifier`, captcha full-path matching. |
| security-and-csrf | 6 | Never shipping `disableCSRFCheck`/`disableOriginCheck`, `trustedOrigins` allowlists and wildcards, validating Origin in routes that call `auth.api` directly, rate limiting with real client addresses and shared storage, revoking sessions on credential change, honest email enumeration protection. |
| deployment | 6 | `advanced.backgroundTasks.handler` on serverless, canonicalizing the request origin behind a TLS-terminating proxy (DPoP `htu`, consent redirects), `nextCookies()` in Next.js, deferring session refresh on read replicas, transaction/platform limits for SSO/SCIM/device flows, the documented post-deploy verification list. |

## SDK & API contract inventory

[sdk-contracts.md](sdk-contracts.md) lists 60 real static/runtime/API contracts
and breaking changes (1.7.x line: initialization throws, base-URL resolution,
adapter limits, `jwt()` plugin throws, endpoint error envelopes, removed and
renamed APIs, storage interfaces, schema migrations, session/cookie behaviour)
with real code patterns, failure severity, and pinned permalinks — independent
of current engine support.

## Reading the guide

With `documentation: true` (the default), a bound consumer must `Read` the
complete `guides/better-auth.md` before editing source files. Read the relevant
`guides/better-auth/<topic>.md` before working in that area.
