# better-auth v1 evidence ledger

Pinned release: **better-auth 1.7.31**. Upstream: `better-auth/better-auth`,
commit `4428f08025f4183537a6c29fc924d994a9f974a1`, package directory
`packages/better-auth` (blob paths in permalinks start at the repository root,
so sibling packages appear as `packages/oauth-provider/...`,
`packages/mcp/...`, and so on). All `blob/<SHA>` URLs below were checked against
a checkout at that exact commit; every line anchor is inside the cited file's
length. All `https://better-auth.com/docs/**` URLs below are archived official
documentation pages (llms.txt `.md` links) whose frontmatter `url:` matches the
cited string byte-for-byte.

## Deterministic rule evidence

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| BETTER-AUTH-001 (blocking) | `docs/content/docs/guides/1-7-upgrade-guide.mdx#L471-L473` ("The old `oidcProvider` plugin is removed"); `packages/better-auth/src/plugins/index.ts#L1-L27` (no `oidcProvider` export) | — (official removal; the export is absent from the module barrel) | Reproduced. `oidcProvider()` is no longer exported from `better-auth/plugins` in 1.7; `oauthProvider()` from `@better-auth/oauth-provider` replaces it. `since` is 1.7.0: 1.6.30 still exports it. |
| BETTER-AUTH-002 (blocking) | `docs/content/docs/guides/1-7-upgrade-guide.mdx#L479-L494` ("MCP moves to its own package"); `packages/better-auth/src/plugins/index.ts#L1-L27` (no `mcp` export) | — (official removal; the export is absent from the module barrel) | Reproduced. `mcp()` moved to `@better-auth/mcp` and now composes with `jwt()` and `@better-auth/cimd`; MCP OAuth endpoints moved from `/mcp/*` to `/oauth2/*`. `since` is 1.7.0: 1.6.30 still exports it. |
| BETTER-AUTH-003 (blocking) | `packages/better-auth/src/auth/base.ts#L14-L38` (the options go to `getEndpoints` and `options.plugins` without a check) | — | Reproduced. No argument, `undefined` and `null` throw `TypeError: Cannot read properties of undefined (reading 'experimental')` at the call, in `better-auth` and `better-auth/minimal`. Text, numbers and lists do not throw and pass. |
| BETTER-AUTH-004 (advisory) | `packages/better-auth/src/context/create-context.ts#L62-L97` (`validateSecret`); `packages/better-auth/src/utils/constants.ts#L1-L1` (`DEFAULT_SECRET`) | `packages/better-auth/src/context/create-context.test.ts#L1552-L1598` | Passing the built-in `DEFAULT_SECRET` literal (`better-auth-secret-12345678901234567890`) throws `You are using the default secret…` when `isProduction`; `isTest()` returns early so test runs never see the throw. |
| BETTER-AUTH-005 (blocking) | `packages/better-auth/src/context/secret-utils.ts#L49-L53` | `packages/better-auth/src/crypto/secret-rotation.test.ts#L383-L387` | Reproduced. `secrets: []` rejects with `` `secrets` array must contain at least one entry. `` from `$context` and every request. `undefined`, `null`, `""`, `0` and `false` work. |
| BETTER-AUTH-006 (blocking) | `docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219` | — (the export is absent from `packages/better-auth/src/client/plugins/index.ts`) `since` is 1.7.0: 1.6.30 still exports it. | Reproduced. `genericOAuthClient is not a function`. |
| BETTER-AUTH-007 (blocking) | `docs/content/docs/guides/1-7-upgrade-guide.mdx#L675-L679` | — | Reproduced. 1.6 exported `getIp` from `better-auth/api`; 1.7 exports `getIP` there. Neither name is exported from `better-auth`. |

Reference-only line anchors used above and in `sdk-contracts.md`:
`packages/better-auth/src/auth/base.ts#L18-L27` (schema-validation logging),
`#L64-L77` (base-URL resolution in the handler);
`packages/better-auth/src/context/create-context.ts#L137-L147` (`allowedHosts`
throw) and `#L398-L402` (`runMigrations` stub);
`packages/better-auth/src/context/secret-utils.ts#L16-L43` (`parseSecretsEnv`)
and `#L45-L90` (`validateSecretsArray`);
`packages/better-auth/src/utils/url.ts#L40-L71` (base-URL format/protocol),
`#L180-L188` (origin from request), `#L404-L437` (dynamic resolution throws);
`packages/better-auth/src/context/init-minimal.ts#L6-L28`;
`packages/better-auth/src/db/adapter-kysely.ts#L15-L17`;
`packages/better-auth/src/plugins/jwt/index.ts#L43-L89`, `#L212-L216`;
`packages/better-auth/src/plugins/jwt/sign.ts#L115-L136`;
`packages/better-auth/src/api/routes/sign-up.ts#L191-L199`;
`packages/better-auth/src/api/routes/sign-in.ts#L524-L532`.

### Why BETTER-AUTH-003 checks only a missing or null argument

`betterAuth()` throws synchronously and in every environment. Other values that
are not objects, such as `betterAuth("x")` or `betterAuth([])`, are read as
options without fields: outside production the instance starts and answers
requests. The rule therefore uses `nonNullish` instead of `plainObject`. A value
that is resolved at run time (`betterAuth(config)`) stays unknown.

### Why BETTER-AUTH-004 is advisory

`validateSecret` throws only when `isProduction` is true, and it returns early
whenever `isTest()` is true. Whether a source file runs in production is a
deployment property the AST engine cannot see, and the literal is a *default*
that a caller may legitimately override at runtime
(`secret: process.env.BETTER_AUTH_SECRET ?? DEFAULT_SECRET`). A blocking rule
would therefore produce false positives on code that is correct in development
and correct-by-environment in production. The literal check ships as an advisory
`notEquals` field check with `allowMissing: true`, so an omitted `secret` (read
from the environment) is never flagged.

## Synthetic examples (verified by the offline smoke harness)

Each case is a synthetic snippet executed offline against the packaged
engine with `better-auth@1.7.31` injected as the resolved dependency. Produced rule sets must equal the expected set exactly
(order-insensitive):

| # | Case name | Snippet (abridged) | Expected | Observed |
| --- | --- | --- | --- | --- |
| 1 | oidcProvider removed (violation) | `import { oidcProvider } from 'better-auth/plugins'; oidcProvider({ loginPage: '/login' })` | `["BETTER-AUTH-001"]` | PASS → `["BETTER-AUTH-001"]` |
| 2 | mcp removed (violation) | `import { mcp } from 'better-auth/plugins'; mcp({ loginPage: '/login' })` | `["BETTER-AUTH-002"]` | PASS → `["BETTER-AUTH-002"]` |
| 3 | jwt plugin valid (valid neighbor) | `import { jwt } from 'better-auth/plugins'; jwt({ jwks: { keyPairConfig: { alg: 'EdDSA' } } })` | `[]` | PASS → `[]` |
| 4 | betterAuth no options (violation) | `import { betterAuth } from 'better-auth'; betterAuth()` | `["BETTER-AUTH-003"]` | PASS → `["BETTER-AUTH-003"]` |
| 5 | betterAuth valid (valid neighbor) | `betterAuth({ secret: 'p9F2kQ7sV4mX1nR8tL3wZ6cB0yH5jD2e' })` | `[]` | PASS → `[]` |
| 6 | betterAuth default secret (violation) | `betterAuth({ secret: 'better-auth-secret-12345678901234567890' })` | `["BETTER-AUTH-004"]` | PASS → `["BETTER-AUTH-004"]` |
| 7 | betterAuth opaque config (unresolved, valid neighbor) | `import { config } from './config'; betterAuth(config)` | `[]` | PASS → `[]` |

Result line: `7 cases, 0 failed`. Case 3 is the valid neighbor that keeps
`better-auth/plugins` import handling honest, case 5 keeps the secret literal
check from flagging an arbitrary string, and case 7 documents the deliberate
non-resolution of a non-literal argument (see Gap #1).

## Manifest: no `engines.node` declaration

At the pinned version there is **no** `engines` field to check:

- the npm registry manifest archived as `manifest.json` records
  `"engines": null`, and
- `packages/better-auth/package.json` declares no `engines` block.

Consequently the pack ships no `manifest` rule. (Node.js version requirements
that do appear in the documentation are scoped to the `auth` CLI — "the `auth`
CLI requires Node.js 22.12 or newer" in the 1.7 upgrade guide — not to the
library's own engine range, so they are not expressible as a consumer
`engines.node` overlap check.)

## Best-practice source verification (archived official docs)

Each row is the archived page (frontmatter `url:` = `https://better-auth.com/docs/<path>.md`)
whose text backs the cited practices.

| Claim | Verified page |
| --- | --- |
| `betterAuth(options)` requires an options object; `database`, `baseURL`, `secret` are the baseline options | `reference/options.md`, `basic-usage/basic-usage.md` |
| Secret resolution order `BETTER_AUTH_SECRET` → `AUTH_SECRET` → `better-auth-secret-12345678901234567890`; production throw; `openssl rand -base64 32` | `reference/options.md`, `reference/security.md` |
| Versioned `secrets` array + `BETTER_AUTH_SECRETS` envelope; first entry current, rest decrypt-only; gaps allowed | `reference/options.md`, `reference/security.md` |
| `baseURL` string vs dynamic object (`allowedHosts`, `protocol`, `fallback`), fail-closed default, `allowedHosts` added to `trustedOrigins` | `reference/options.md`, `guides/dynamic-base-url.md` |
| Forwarded headers ignored for dynamic baseURL unless `advanced.trustedProxyHeaders: true` | `guides/1-7-upgrade-guide.md`, `reference/security.md` |
| Base-URL resolution priority (config → env → forwarded headers → request URL) | `reference/security.md` |
| `telemetry.enabled` defaults to false; `logger` and `onAPIError` shapes | `reference/options.md`, `reference/telemetry.md` |
| `appName` is the TOTP issuer; `basePath` default `/api/auth`; `advanced.cookiePrefix` cookie naming | `reference/options.md`, `concepts/cookies.md` |
| `better-auth/minimal` drops Kysely: no direct connections, no built-in migrations | `guides/optimizing-for-performance.md` |
| Core tables `user`/`session`/`account`/`verification`; `additionalFields` with `input`/`returned`; `(providerId, accountId)` identity | `concepts/database.md`, `concepts/oauth.md` |
| `SecondaryStorage` requires `get`, `getAndDelete`, `increment`, `set`, `delete`; node-redis `multi().incr().expire(NX)` | `concepts/database.md`, `guides/1-7-upgrade-guide.md` |
| `advanced.database.joins`, `usePlural`, `relationName`, `generateId`, `defaultFindManyLimit`, `validateSchema` | `reference/options.md`, `adapters/drizzle.md`, `concepts/database.md` |
| Index columns per table/plugin; 1.7.31 generates them | `packages/core/src/db/get-tables.ts`, generated SQLite, Drizzle and Prisma schemas. `guides/optimizing-for-performance.md` still says that generation does not add indexes. |
| Session `expiresIn`/`updateAge`/`freshAge`/`disableSessionRefresh`/`deferSessionRefresh`; core columns not writable via `updateSession` | `concepts/session-management.md`, `reference/options.md` |
| Cookie-cache `compact`/`jwt`/`jwe`, `refreshCache`, `version`, `disableCookieCache`, revocation window, privileged ops | `concepts/session-management.md`, `concepts/cookies.md` |
| `jwt({ sessionCookieCache: true })` requires `strategy: "jwt"` and forbids `jwt.sign` | `plugins/jwt.md`, `concepts/session-management.md` |
| Secondary storage steals sessions; `storeSessionInDatabase`, `preserveSessionInDatabase` marks rows ended | `concepts/session-management.md`, `concepts/database.md` |
| `crossSubDomainCookies.domain` scope warning, `useSecureCookies`, Safari ITP proxy/parent-domain fixes | `concepts/cookies.md`, `reference/options.md` |
| Stateless mode defaults (`strategy: "jwe"`, `refreshCache`, `storeAccountCookie`), `cookieCache.version` kill switch | `concepts/session-management.md`, `reference/options.md` |
| Callback URL = `/api/auth/callback/${providerName}`; generic OAuth callback moved to `/api/auth/callback/:id` | `concepts/oauth.md`, `guides/1-7-upgrade-guide.md` |
| Account selectors `{ accountId }` / `{ useAccountCookie: true }`; `providerId` is not a selector; `accountSubject` | `guides/1-7-upgrade-guide.md`, `concepts/oauth.md` |
| `user.validateUserInfo` runs on create-user, link-account and sign-in with the fresh provider email | `concepts/oauth.md`, `concepts/users-accounts.md` |
| `account.accountLinking` (`enabled`, `trustedProviders`, `allowDifferentEmails`), `encryptOAuthTokens`, `storeStateStrategy` | `reference/options.md`, `concepts/users-accounts.md` |
| PKCE on by default for generic OAuth; plain-string `authorizationUrlParams`/`tokenUrlParams`; state cookie is in-flight | `guides/1-7-upgrade-guide.md`, `reference/security.md` |
| Providers without email (`mapProfileToUser` placeholder), `disableSignUp`, `disableImplicitSignUp`, `disableIdTokenSignIn`, per-provider `requireEmailVerification` | `concepts/oauth.md`, `reference/options.md` |
| Server+client plugin pairing; separate `auth.ts` / `auth-client.ts`; plugin `rateLimit`, hooks, `isTrustedOrigin` | `concepts/plugins.md`, `concepts/client.md` |
| In-core plugin export surface vs split `@better-auth/*` packages; `oidcProvider` removal; MCP move | `guides/1-7-upgrade-guide.md`, `plugins/mcp.md`, `plugins/oauth-provider.md` |
| `jwt()` options: `jwksPath`, `remoteUrl` + `alg`, `rotationInterval`/`gracePeriod`, `disablePrivateKeyEncryption`, `definePayload`, `jwks` table | `plugins/jwt.md` |
| Two-factor: `enableTwoFactor` method/totpURI/backup codes, `skipVerificationOnEnable`, `issuer`, `trustDevice` 30 days, `ACCOUNT_TEMPORARILY_LOCKED`, `allowPasswordless` | `plugins/2fa.md`, `guides/1-7-upgrade-guide.md` |
| Organization: `organizationHooks` (legacy `organizationCreation` deprecated), `createAccessControl`/`newRole`, `teams.enabled`, `team.memberCount` | `plugins/organization.md`, `guides/1-7-upgrade-guide.md` |
| `emailOTP` options (`otpLength` 6, `expiresIn` 300, `allowedAttempts`, `overrideDefaultEmailVerification`), `verification.storeIdentifier` prefixes | `plugins/email-otp.md`, `reference/options.md` |
| Captcha `endpoints` full-path matching (`/sign-in/*`, `/sign-in/**`), default protected paths, providers, `secretKey`/`siteKey` | `plugins/captcha.md`, `guides/1-7-upgrade-guide.md` |
| CSRF layers, `disableCSRFCheck` vs `disableOriginCheck` (both disable CSRF), `auth.api` skips the checks, `isTrustedOrigin` | `reference/security.md` |
| `trustedOrigins` wildcards/protocol semantics/custom schemes; dynamic function invoked without a request | `reference/security.md`, `reference/options.md` |
| Rate limiting: dev-disabled default, `window`/`max`, `customRules`, `storage`, `customStorage.consume`, `X-Retry-After`, `ipAddressHeaders`/`trustedProxies` | `concepts/rate-limit.md`, `reference/security.md`, `reference/options.md` |
| `revokeOtherSessions` on `changePassword`, `revokeSessionsOnPasswordReset` transaction semantics, scrypt default | `concepts/session-management.md`, `reference/options.md`, `reference/security.md` |
| Email enumeration protection only with `requireEmailVerification`/`autoSignIn: false`; `customSyntheticUser`; `/change-email` always succeeds | `authentication/email-password.md`, `reference/security.md` |
| `advanced.backgroundTasks.handler`, `runInBackground`, eventual-consistency warning | `reference/options.md`, `guides/optimizing-for-performance.md` |
| DPoP `htu` vs internal bind address; relative `consentPage`/`loginPage`; canonicalize origin at the route boundary | `guides/1-7-upgrade-guide.md` |
| `nextCookies()` must be the last plugin; `toNextJsHandler`; RSC prefetch | `integrations/next.md`, `guides/optimizing-for-performance.md` |
| SCIM 1.7 models, native interactive transactions (Cloudflare D1 cannot), never links by email (409), reprovisioning steps | `guides/1-7-upgrade-guide.md`, `plugins/scim.md` |
| Device authorization HTTPS approval UI requirements; `oauthDeviceAuthorization()` opt-in grant | `plugins/device-authorization.md`, `guides/1-7-upgrade-guide.md` |
| `npx auth generate` / `migrate` / `check schema` / `secret` / `upgrade` CLI commands | `concepts/cli.md`, `concepts/database.md` |
| 1.7 post-deploy verification list; lockstep `@better-auth/*` upgrade and Node.js 22.12+ for the CLI | `guides/1-7-upgrade-guide.md` |

## Engine Gaps

Real better-auth contracts the current engine cannot express with its
top-level-argument field checks. They are delivered as best practices or
documented here instead of as blocking rules, to keep zero false positives.

| # | Contract | Why the engine cannot express it | Evidence |
| --- | --- | --- | --- |
| 1 | `betterAuth(config)` where `config` is not a literal | Argument resolution only inspects literal/plain-object syntax; an imported or computed options value stays opaque. Smoke case 7 (`betterAuth opaque config`) is deliberately clean. | `packages/better-auth/src/auth/full.ts#L27-L31` |
| 2 | Nested option contracts: `baseURL: { allowedHosts: [] }` throws at context creation | No rule yet. `checks[].fields` accepts a path such as `baseURL.allowedHosts`, so a rule is possible. It was not written or tested here. | `packages/better-auth/src/context/create-context.ts#L137-L147`; `reference/options.md` |
| 3 | `jwt()` option validation: `jwks.remoteUrl` required with `jwt.sign`, `keyPairConfig.alg` required with `remoteUrl`, `jwksPath` must start with `/` and not contain `..` | No rule yet. Paths, `startsWith`, `notContains` and `when` exist in the field checks. The rules were not written or tested here. | `packages/better-auth/src/plugins/jwt/index.ts#L43-L68` |
| 4 | `jwt({ sessionCookieCache: true })` requires `session.cookieCache.strategy === "jwt"` | Cross-field, cross-object implication between the plugin argument and a different top-level option on `betterAuth()`. | `packages/better-auth/src/plugins/jwt/index.ts#L74-L89` |
| 5 | `emailAndPassword: { enabled: true }` gate: sign-up/sign-in return 400 `EMAIL_PASSWORD_SIGN_UP_DISABLED` / `EMAIL_PASSWORD_DISABLED` | The failure is an endpoint-level 400 produced at request time, not a throw at the call site; and detecting it would require reading a sibling option (`enabled`) of the options object. | `packages/better-auth/src/api/routes/sign-up.ts#L191-L199`; `packages/better-auth/src/api/routes/sign-in.ts#L524-L532` |
| 6 | Test-environment bypass of `DEFAULT_SECRET` validation | `validateSecret` returns early when `isTest()`; environment detection is runtime state, so a blocking literal check would false-positive on test fixtures. | `packages/better-auth/src/context/create-context.ts#L62-L70` |
| 7 | `BETTER_AUTH_SECRETS` env parsing errors (`Invalid BETTER_AUTH_SECRETS entry at position N…`, invalid version, empty value) | Parsing happens on an environment-variable string, not on a source-code call argument. | `packages/better-auth/src/context/secret-utils.ts#L16-L43` |
| 8 | `secrets` array validation (empty array, duplicate version, empty value, non-integer version) | The empty array is BETTER-AUTH-005. Duplicate versions and the content of an entry have no check. | `packages/better-auth/src/context/secret-utils.ts#L45-L90` |
| 9 | `better-auth/minimal` rejects direct database connections and `runMigrations()` | Depends on which entry point is imported (`better-auth/minimal` vs `better-auth`) *and* on the shape of `database` (a dialect object vs an adapter), a module-identity + argument-shape combination. | `packages/better-auth/src/context/init-minimal.ts#L6-L28`; `guides/optimizing-for-performance.md` |
| 10 | Dynamic base URL runtime throws (`Host "…" is not in the allowed hosts list.`, `Could not determine host from request headers…`) | They depend on the incoming request host at request time, which is invisible to static analysis. | `packages/better-auth/src/utils/url.ts#L404-L437` |
| 11 | `generateId` / `usePlural` / `joins` / `relationName` consistency across ORM schema files | Spans generated Drizzle/Prisma schema files and the adapter call, not a single argument expression. | `adapters/drizzle.md`; `concepts/database.md` |
| 12 | Captcha `endpoints` must be full paths or explicit wildcards (`/sign-in/*`), and setting `endpoints` replaces the defaults | Path-pattern semantics inside an array option; also depends on `basePath`. | `plugins/captcha.md`; `guides/1-7-upgrade-guide.md` |
| 13 | `advanced.trustedProxyHeaders: true` must only be set when the edge sets `X-Forwarded-Host`/`X-Forwarded-Proto` | Deployment-topology property; no static signal exists. | `reference/security.md`; `reference/options.md` |
| 14 | `advanced.disableCSRFCheck` / `disableOriginCheck` must not be reachable in production | Environment-gated risk, not a syntactic error; a blocking rule would fire on deliberate local debugging. | `reference/security.md` |

### Verified contracts delivered as best practices only (no call-site throw)

- `emailAndPassword.enabled` gating (BETTER-AUTH-BP-004) and email enumeration
  protection (BETTER-AUTH-BP-043): behavior is an endpoint response, not a
  constructor throw.
- Removed/renamed 1.6→1.7 APIs beyond the four shipped blocking rules
  (`verifyAccessToken` → `verifyBearerToken`,
  `validAudiences` → `resources`, `scopes` → `requiredScopes`,
  `experimental.joins` → `advanced.database.joins`, `signIn.oauth2` →
  `signIn.social`) are catalogued in [sdk-contracts.md](sdk-contracts.md)
  rather than as selectors: the 1.7 upgrade guide documents them as renames,
  and several are only reachable through the split `@better-auth/*` packages,
  which the pack's `dependency` does not resolve.
- Session/cookie tuning (`expiresIn`, `updateAge`, `freshAge`,
  `cookieCache.strategy`, `deferSessionRefresh`) has no runtime rejection, so
  it is guidance only.
