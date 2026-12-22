# better-auth v1 — SDK & API contract inventory (engine-independent)

Pinned: **better-auth 1.7.31**, upstream `better-auth/better-auth` @
`4428f08025f4183537a6c29fc924d994a9f974a1` (package directory
`packages/better-auth`; blob paths start at the repository root).

This is a complete, engine-independent inventory of real runtime contracts and
breaking changes for the pinned 1.7 line: startup/context-creation throws,
base-URL resolution, adapter limits, `jwt()` plugin validation, endpoint error
envelopes and codes, removed/renamed APIs, storage interfaces, schema/data
migrations, and session/cookie behaviour. It is written for the engine team to
implement checks in parallel and for AI agents to avoid real bugs. **No rule
here was dropped or censored because of what the current AST engine supports.**
Every permalink was verified against the checkout at the pinned SHA (line
anchors inside the file's length); `https://better-auth.com/docs/**` links are
archived official documentation pages.

Severity legend: **throw** = synchronous runtime exception at startup or call
time; **HTTP** = endpoint-level 4xx/5xx rejection with a code; **type** =
TypeScript compile-time error after upgrade; **behavior** = silent behavior
change; **removed** = symbol no longer exists; **migration** = required data or
schema step.

**Total: 60 contracts** (14 initialization/configuration throws, 4 dynamic
base-URL rules, 5 database-adapter rules, 7 `jwt()` plugin rules, 8 endpoint
gates and error envelopes, 9 removed/renamed APIs, 3 storage/adapter contracts,
4 schema/data migrations, 6 session/cookie and identity behaviour changes).

## 1. Initialization and configuration throws (1–14)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source / test |
| --- | --- | --- | --- | --- |
| 1 | Options object is mandatory | `betterAuth()` or `betterAuth("x")` | throw: `betterAuth()` → `TypeError: Cannot read properties of undefined (reading 'experimental')` at the call. `betterAuth("x")` does not throw there: it runs as if no option was set | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L28-L37 · https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/full.ts#L27-L31 |
| 2 | Secret is mandatory outside tests | `betterAuth({ database, baseURL })` with no `secret`/`BETTER_AUTH_SECRET` | throw in production: `You are using the default secret. Please set \`BETTER_AUTH_SECRET\`…`. Without a secret the default literal is used, so the message `BETTER_AUTH_SECRET is missing…` in the same function is never reached. Outside production the app runs with the public default | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L78-L82 |
| 3 | Built-in default secret rejected in production | `betterAuth({ secret: "better-auth-secret-12345678901234567890" })` | throw: `You are using the default secret. Please set \`BETTER_AUTH_SECRET\`…` when `isProduction` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L72-L76 · https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/utils/constants.ts#L1-L1 · https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.test.ts#L1552-L1598 |
| 4 | Test-environment bypass (valid, not a bug) | running the same default-secret config under test | valid: `validateSecret` returns early when `isTest()`; guard any secret check against test fixtures | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L68-L70 |
| 5 | `secrets: []` is rejected | `betterAuth({ secrets: [] })` | throw: `` `secrets` array must contain at least one entry. `` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53 |
| 6 | `secrets` version must be a non-negative integer | `secrets: [{ version: "v2", value: "…" }]` | throw: `` Invalid version v2 in `secrets`. Version must be a non-negative integer. `` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L57-L65 |
| 7 | `secrets` value must be non-empty | `secrets: [{ version: 1, value: "" }]` | throw: `` Empty secret value for version 1 in `secrets`. `` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L66-L70 |
| 8 | `secrets` versions must be unique | `secrets: [{version:1,v:"a"},{version:1,v:"b"}]` | throw: `` Duplicate version 1 in `secrets`. Each version must be unique. `` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L71-L75 |
| 9 | `BETTER_AUTH_SECRETS` entry must be `<version>:<secret>` | `BETTER_AUTH_SECRETS=newsecret` | throw: `Invalid BETTER_AUTH_SECRETS entry at position 1. Expected format: "<version>:<secret>"` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L23-L27 |
| 10 | `BETTER_AUTH_SECRETS` version must be an integer | `BETTER_AUTH_SECRETS=a:secret` | throw: `Invalid version in BETTER_AUTH_SECRETS entry at position 1. Version must be a non-negative integer.` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L29-L33 |
| 11 | `BETTER_AUTH_SECRETS` value must be non-empty | `BETTER_AUTH_SECRETS=1:` | throw: `Empty secret value for version 1 in BETTER_AUTH_SECRETS.` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L35-L39 |
| 12 | Dynamic `baseURL` needs at least one allowed host | `baseURL: { allowedHosts: [] }` | throw: `baseURL.allowedHosts cannot be empty. Provide at least one allowed host pattern (e.g., ["myapp.com", "*.vercel.app"]).` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L139-L147 |
| 13 | `baseURL` must parse and use http/https | `baseURL: "example.com"` or `baseURL: "ftp://example.com"` | throw: `Invalid base URL: example.com. Please provide a valid base URL.` / `Invalid base URL: ftp://example.com. URL must include 'http://' or 'https://'` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/utils/url.ts#L40-L50 · https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/utils/url.ts#L52-L71 |
| 14 | Handler needs a derivable base URL when none is configured | `betterAuth({ secret })` serving a request with no usable origin | throw: `Could not get origin from request. Please provide a valid base URL.` The message `Could not get base URL from request…` needs a handler call without a request | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L65-L77 |

## 2. Dynamic base-URL resolution (15–18)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source |
| --- | --- | --- | --- | --- |
| 15 | No request host and no `fallback` | `baseURL: { allowedHosts: ["myapp.com"] }` on a host-less request | throw: `Could not determine host from request headers. Please provide a fallback URL in your baseURL config.` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/utils/url.ts#L404-L414 |
| 16 | Unknown host and no `fallback` | request arriving on `evil.example` with `allowedHosts: ["myapp.com"]` | throw: `Host "evil.example" is not in the allowed hosts list. Allowed hosts: myapp.com. …` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/utils/url.ts#L416-L437 |
| 17 | Request origin cannot be parsed | malformed `request.url` during origin derivation | throw: `Could not get origin from request. Please provide a valid base URL.` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/utils/url.ts#L180-L188 |
| 18 | `fallback` turns both throws into a resolved origin (valid neighbor) | `baseURL: { allowedHosts: ["myapp.com"], fallback: "https://myapp.com" }` | valid: unmatched/missing hosts resolve to `fallback` instead of throwing; the fallback origin is added to `trustedOrigins` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/utils/url.ts#L406-L431 |

## 3. Database adapters and `better-auth/minimal` (19–23)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source |
| --- | --- | --- | --- | --- |
| 19 | `better-auth/minimal` cannot use a direct database connection | `import { betterAuth } from "better-auth/minimal"` with `database: { dialect: "postgres" }` | throw: `Direct database connection requires Kysely. Please use \`better-auth\` instead of \`better-auth/minimal\`, or provide an adapter (drizzleAdapter, prismaAdapter, etc.)` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/init-minimal.ts#L6-L11 |
| 20 | `better-auth/minimal` cannot run migrations | `await auth.$context.then(c => c.runMigrations())` in minimal mode | throw: `Migrations are not supported in 'better-auth/minimal'. Please use 'better-auth' for migration support.` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/init-minimal.ts#L21-L25 |
| 21 | Kysely adapter initialization failure | invalid/unsupported `database` dialect passed to the Kysely adapter path | throw: `Failed to initialize database adapter` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/db/adapter-kysely.ts#L15-L17 |
| 22 | `runMigrations` exists only on the concrete init implementation | calling `ctx.runMigrations()` on a context built by the shared base helper | throw: `runMigrations will be set by the specific init implementation` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L398-L402 |
| 23 | Adapters without schema introspection skip schema validation (valid neighbor) | Drizzle/Prisma/custom adapter with `advanced.database.validateSchema` unset | valid: logs once that schema validation is unavailable for the adapter and continues; `validateSchema: true` raises the log level to warn | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L18-L27 |

## 4. `jwt()` plugin validation (24–30)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source |
| --- | --- | --- | --- | --- |
| 24 | `jwt.sign` requires a remote JWKS URL | `jwt({ jwt: { sign: signer } })` | throw: `options.jwks.remoteUrl must be set when using options.jwt.sign` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/plugins/jwt/index.ts#L45-L49 |
| 25 | `remoteUrl` requires an explicit algorithm | `jwt({ jwks: { remoteUrl: "https://cdn.example/.well-known/jwks.json" } })` | throw: `options.jwks.keyPairConfig.alg must be specified when options.jwks.remoteUrl is used for OpenID metadata` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/plugins/jwt/index.ts#L52-L56 |
| 26 | `jwksPath` must be absolute and traversal-free | `jwt({ jwks: { jwksPath: "jwks" } })`, `jwksPath: "/../x"`, `jwksPath: ""` | throw: `options.jwks.jwksPath must be a non-empty string starting with '/' and not contain '..'` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/plugins/jwt/index.ts#L58-L68 |
| 27 | `sessionCookieCache` requires the `jwt` cookie-cache strategy | `betterAuth({ plugins: [jwt({ sessionCookieCache: true })], session: { cookieCache: { enabled: true } } })` | throw: `` `jwt({ sessionCookieCache: true })` requires `session.cookieCache.strategy = "jwt"`. `` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/plugins/jwt/index.ts#L79-L83 |
| 28 | `sessionCookieCache` cannot be combined with `jwt.sign` | `jwt({ sessionCookieCache: true, jwt: { sign } })` | throw: `` `jwt({ sessionCookieCache: true })` requires locally managed JWT plugin keys and does not support `jwt.sign`. `` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/plugins/jwt/index.ts#L85-L89 |
| 29 | No JWKS rows in the database | JWT endpoint called when the `jwks` table is empty and key creation produced nothing | throw: `No key sets found. Make sure you have a key in your database.` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/plugins/jwt/index.ts#L212-L216 |
| 30 | Explicit signing key must exist with the requested alg | `signJWT` with `overrideOptions.signingKeyId` / `signingAlgorithm` | throw: `signJWT: signingKeyId "<id>" not found in JWKS. The key must be provisioned before it can be referenced.` and `… has alg "<keyAlg>" but signingAlgorithm was set to "<alg>".` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/plugins/jwt/sign.ts#L119-L135 |

## 5. Endpoint gates and error envelopes (31–38)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source |
| --- | --- | --- | --- | --- |
| 31 | Email/password sign-up gate | `POST /sign-up/email` without `emailAndPassword: { enabled: true }` (or with `disableSignUp`) | HTTP 400: `{ code: "EMAIL_PASSWORD_SIGN_UP_DISABLED", message: "Email and password sign up is not enabled" }` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/api/routes/sign-up.ts#L191-L199 |
| 32 | Email/password sign-in gate | `POST /sign-in/email` without `emailAndPassword.enabled` | HTTP 400: `{ code: "EMAIL_PASSWORD_DISABLED", message: "Email and password is not enabled" }` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/api/routes/sign-in.ts#L524-L532 |
| 33 | Duplicate-email sign-up is observable unless enumeration protection is active | repeated `POST /sign-up/email` with the same address while `autoSignIn` is true and `requireEmailVerification` is false | HTTP 422 for the existing address; returns a synthetic 200 only when `requireEmailVerification` is true or `autoSignIn` is false | https://better-auth.com/docs/authentication/email-password.md |
| 34 | OAuth endpoints return RFC 6749 error envelopes | malformed token/authorize/revoke/introspect/register/end-session request | HTTP: `{ error, error_description }` instead of the previous generic validation-error shape | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L417-L421 |
| 35 | UserInfo rejects invalid access tokens | `GET /oauth2/userinfo` with a bad bearer token | HTTP 401 `invalid_token` with a `WWW-Authenticate` header | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L768-L768 |
| 36 | Revoking a valid JWT access token is refused | `POST /oauth2/revoke` with a live JWT access token | HTTP 400 `unsupported_token_type`; revoke refresh tokens or opaque access tokens instead | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L379-L383 |
| 37 | Confidential client must use its registered auth method | client registered `client_secret_basic` sending `client_secret_post` (or vice versa) | HTTP 400 `invalid_client` for body auth; HTTP 401 `invalid_client` with a Basic challenge for Basic auth | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L405-L409 |
| 38 | Authorization-code redemption failure code changed | redeeming an invalid/expired authorization code | HTTP 400 `invalid_grant` (was 401 `invalid_client` / `invalid_request`) | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L777-L777 |

## 6. Removed and renamed APIs (39–47)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source |
| --- | --- | --- | --- | --- |
| 39 | `oidcProvider` removed from `better-auth/plugins` | `import { oidcProvider } from "better-auth/plugins"` | removed: module barrel no longer exports it (undefined → TypeError on call); use `oauthProvider` from `@better-auth/oauth-provider` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L471-L473 · https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/plugins/index.ts#L1-L27 |
| 40 | MCP plugin moved to `@better-auth/mcp` | `import { mcp } from "better-auth/plugins"` | removed: install `@better-auth/mcp` + `@better-auth/cimd`, add the required `jwt()` plugin, rename `withMcpAuth` → `requireMcpAuth` and `mcpHandler` → `createMcpProtectedRequestHandler`, endpoints `/mcp/*` → `/oauth2/*` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L479-L494 |
| 41 | `getIp` renamed to `getIP` | `import { getIp } from "better-auth/api"` | removed: import `getIP` from `better-auth/api` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L675-L679 |
| 42 | `verifyAccessToken` renamed, DPoP needs a different helper | `verifyAccessToken(token)` on a protected-resource endpoint | removed/behavior: renamed `verifyBearerToken` (now rejects DPoP tokens); use `verifyAccessTokenRequest` on endpoints that may receive DPoP | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L333-L337 |
| 43 | `validAudiences` removed in favour of protected resources | `oauthProvider({ validAudiences: [...] })` | removed: move each entry into `resources`, link clients via `oauthClientResource` or registration; shortest refresh lifetime wins | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L311-L321 |
| 44 | Protected-resource scope options renamed | protected operation configured with `scopes` | type: rename `scopes` → `requiredScopes`, use `challengeScopes` for the `WWW-Authenticate` hint, `createInsufficientScopeError` / `createResourceServerChallenge` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L341-L343 |
| 45 | `experimental.joins` moved | `betterAuth({ experimental: { joins: true } })` | behavior: replace with `advanced.database.joins: true` and regenerate Drizzle/Prisma relations | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L667-L669 |
| 46 | Generic OAuth rebuilt on the social-provider path | `signIn.oauth2({ providerId })`, `oauth2.link()`, callback `/api/auth/oauth2/callback/:id`, `genericOAuthClient()` | removed: use `signIn.social({ provider })`, `linkSocial()`, callback `/api/auth/callback/:id`; drop `genericOAuthClient`; remove `issuer`/`requireIssuerValidation`; PKCE defaults on | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219 |
| 47 | Signed-assertion request builders are async and renamed | `createAuthorizationCodeRequest(...)`, `createRefreshAccessTokenRequest(...)`, `createClientCredentialsTokenRequest(...)` | removed: use the async `authorizationCodeRequest`, `refreshAccessTokenRequest`, `clientCredentialsTokenRequest`; bad algorithm/key material now fails at startup | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L265-L269 |

## 7. Storage and adapter contracts (48–50)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source |
| --- | --- | --- | --- | --- |
| 48 | Secondary storage must implement `increment` and `getAndDelete` | `secondaryStorage: { get, set, delete }` only | type: both methods were optional and are now required. throw: with rate limiting in secondary storage and no `increment`, every request fails with `Secondary-storage rate limiting requires SecondaryStorage.increment.`; `increment(key, ttl)` sets the expiry only on first creation, `getAndDelete(key)` is atomic | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L655-L659 |
| 49 | Rate-limit storage uses a single `consume` | `rateLimit: { customStorage: { get, set } }` | throw on every limited request (`storage.consume is not a function`): implement `consume(key, rule)` that checks and increments in one atomic step; separate `get`/`set` are no longer accepted | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L661-L665 |
| 50 | Drizzle `usePlural: true` uses singular many-to-one relation keys | generated schema with plural relation keys, or mismatched `relationName` on two foreign keys to the same table | behavior/type: regenerate the schema, update code that read the plural keys, keep `relationName` identical on both sides (`tests_userId` plural vs `test_userId` singular) | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L671-L673 · https://better-auth.com/docs/adapters/drizzle.md |

## 8. Schema and data migrations (51–54)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source |
| --- | --- | --- | --- | --- |
| 51 | SCIM 1.7 requires full reprovisioning and native transactions | upgrading a 1.6 SCIM deployment, or running SCIM on Cloudflare D1 | migration: seven new models (`scimConnectionBinding`, `scimIdentityTombstone`, `scimSubject`, `scimUser`, `scimGroup`, `scimGroupMember`, `scimProjectionGrant`); legacy tables are not converted; no email linking (409 Conflict without `identity.resolveUser`); D1 cannot provide the required transactions | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L548-L595 |
| 52 | OAuth client records must be migrated by hand | `oauthApplication` rows, `redirectUrls`, `oauthAccessToken` table from 1.6 | migration: copy/re-register as `oauthClient` (`redirectUrls` → `redirectUris`, `metadata` → JSON), expire old tokens, drop or rename `oauthAccessToken` (the CLI does not copy or rename); drop removed `type`/`public` columns; `jwks: [key]` → `jwks: { keys: [key] }`; remove `silenceWarnings` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L297-L309 |
| 53 | Device codes get unique indexes and bounded values | duplicate `deviceCode`/`userCode` values; custom `generateDeviceCode`/`generateUserCode` returning long strings; MySQL/SQL Server unbounded columns | migration: deduplicate both columns before the unique indexes are created, convert to bounded strings on MySQL/SQL Server, keep generated codes ≤191 characters | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L697-L699 |
| 54 | SAML configuration and validation semantics changed | `oidcConfig.mapping.id` / `samlConfig.mapping.id`, `spMetadata`, old ACS URL, IdP-initiated logins, `wantAssertionsSigned` | removed/behavior: mappings keep only email/name/image; `spMetadata` removed; ACS URL is `<baseURL>/sso/saml2/sp/acs/:providerId`; `saml.allowIdpInitiated` now defaults off; `wantAssertionsSigned` is enforced on the assertion element; redirect error codes are the full lowercased codes | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L500-L530 |

## 9. Session, cookie and identity behaviour (55–60)

| # | Contract | Real code pattern | Why it fails / Severity | Pinned upstream source |
| --- | --- | --- | --- | --- |
| 55 | Cookie-cache sessions outlive revocation for `maxAge` | `session: { cookieCache: { enabled: true, maxAge: 3600 } }` then revoking a session | behavior: the cached `session_data` cookie validates without a database read until `maxAge`; use a short `maxAge` or `disableCookieCache: true` for privileged operations (passkey, 2FA, device auth, account linking always re-check the session) | https://better-auth.com/docs/concepts/session-management.md |
| 56 | Sign-out revokes session-bound OAuth tokens and sends logout messages | OAuth Provider access token held by a client after the user signs out | behavior: tokens tied to the ended session read as inactive at introspection/userinfo; back-channel logout requires the `jwt()` plugin, absolute public HTTPS URLs, and `advanced.backgroundTasks.handler` on serverless | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L345-L351 |
| 57 | Account selectors must be explicit and strongly typed | `getAccessToken({ providerId: "github" })`, or omitting the selector to fall back to the account cookie | type/behavior: pass `{ accountId: account.id, userId? }` or `{ useAccountCookie: true, userId? }`; `providerId` is never a selector; `mapProfileToUser` cannot return `id`; provider identity lives in `getUserInfo().data` | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L187-L192 |
| 58 | Captcha rules match full paths only | `captcha({ endpoints: ["/sign-in"] })` | behavior: a partial path no longer matches; use `/sign-in/*` or `/sign-in/**` (which also matches `/sign-in/email-otp`) or list exact protected endpoints | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L685-L691 |
| 59 | `max_age` is enforced and reads session timestamps as dates | client sending `max_age`, or a custom schema storing session timestamps as text | behavior: a login older than `max_age` is redirected to log in; text-typed timestamps can be misread into a login loop, so store date/timestamp columns | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L385-L391 |
| 60 | Microsoft account identifiers must be migrated from `sub` to `oid` | existing rows with `providerId: "microsoft"` or `"microsoft-entra-id"` | migration: replace each `accountId` with the verified directory `oid` before accepting production traffic; `mapProfileToUser` cannot override it, and `common`/`organizations`/`consumers` tenants must move to the built-in Microsoft provider | https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L196-L205 |

## Notes for the engine team

- Only row 1 throws at the call. Rows 2–13 reject the context promise: `betterAuth()`
  returns, `auth.$context` and every request fail, and an unhandled rejection ends the
  Node.js process. Nested options such as `baseURL.allowedHosts` can be reached with a
  path in `checks[].fields` — see the Engine Gaps table in [evidence.md](evidence.md).
- Rows 24–30 are the only per-plugin startup throws that are entirely inside one
  call's own argument, which makes `jwt()` the most tractable candidate for a
  future selector.
- Row 4 and row 18 are **valid** patterns that naive checks would false-positive
  on: a default secret under test, and an unmatched host resolved by `fallback`.
- Row 33 and row 55 have no throw at all; they are observable-behavior contracts
  and belong in documentation and best practices, not in blocking rules.
- Rows 39–47 are removals/renames across the 1.6→1.7 boundary. Four of them
  (`oidcProvider`, `mcp`, `genericOAuthClient`, `getIp`) ship as blocking selectors because the
  modules no longer export the names; the rest live in split `@better-auth/*` packages
  or in option shapes the engine cannot inspect from the core `better-auth`
  dependency.
