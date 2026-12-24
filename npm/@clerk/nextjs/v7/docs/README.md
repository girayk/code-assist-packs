# @clerk/nextjs pack (v7)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the Clerk Next.js SDK, pinned to **@clerk/nextjs
7.15.3** (upstream `clerk/javascript` commit
`985ed9be05fb3d105bce9fd33563139ee0a60328`, package directory `packages/nextjs`).

Scope is deliberately Next.js App Router only: the Clerk v7 surface for
`clerkMiddleware`, the App Router `auth()`/`currentUser()`/`clerkClient()`
helpers, the `@clerk/nextjs/webhooks` verifier, the client hooks and the Core 3
`<Show>` component. The sibling SDKs that ship from the same monorepo (`astro`,
`chrome-extension`, `electron`, `expo`, `js-frontend`, `nuxt`, `react-router`,
`tanstack-react-start`, `vue`) are out of scope.

Every deterministic rule cites a pinned `blob/985ed9be…` source verified against
the upstream repository at that commit; every best practice cites official Clerk
documentation. See [evidence.md](evidence.md) for the rule ledger, the
smoke-fixture table and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory (50 rows).

## Deterministic rules (11: 3 blocking, 8 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| CLERK-NEXT-001 | manifest `engines.node` | no | Consumer Node range must overlap `>=20.9.0` (the package's declared `engines.node`). |
| CLERK-NEXT-002 | call `auth` or `auth.protect` from `@clerk/nextjs` | yes | The package root has no `auth` export — only `export declare const auth: never`. Import from `@clerk/nextjs/server`. |
| CLERK-NEXT-003 | call `authMiddleware` / `withClerkMiddleware` | yes | `authMiddleware()` was removed in 6.0.0; `withClerkMiddleware()` is gone since v5. Use `clerkMiddleware()`. |
| CLERK-NEXT-004 | jsx `<SignedIn>` / `<SignedOut>` / `<Protect>` | yes | Removed in Clerk Core 3 (7.0.0); the remaining stubs throw when rendered. Use `<Show when={…}>`. |
| CLERK-NEXT-005 | call `createRouteMatcher` | no | Deprecated since 7.5.14; warns and steers to resource-based checks. |
| CLERK-NEXT-006 | call `auth` (un-awaited) | no | `auth()` is async; a bare statement discards the promise, and `const { userId } = auth()` reads the promise. |
| CLERK-NEXT-007 | call `auth.protect` (un-awaited) | no | `auth.protect()` is async; an un-awaited call never redirects or 404s/401s. |
| CLERK-NEXT-008 | call `clerkClient` (un-awaited) | no | `clerkClient` is an async factory; `.users` on the promise is `undefined`. |
| CLERK-NEXT-009 | call `currentUser` (un-awaited) | no | `currentUser()` is async and hits the Backend API. |
| CLERK-NEXT-010 | call `verifyWebhook` (un-awaited) | no | `verifyWebhook()` rejects on a bad Svix signature; the promise must be awaited. |
| CLERK-NEXT-011 | import `*` from `@clerk/clerk-react` | no | The browser-only SDK is the wrong package in a Next.js app. Applies only when the project declares `next`. |

CLERK-NEXT-001 is a manifest rule that only compares declared ranges, so it is
advisory. CLERK-NEXT-002/003/004 were reproduced: a named import of a missing export stops
`next build`, and the removed components throw when they are rendered. Every other
rule is advisory because the reported code still runs.

## Best practices (41 across 8 topics)

`core` renders inline in `guides/clerk-nextjs.md`; the other topics render as
`guides/clerk-nextjs/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, code patterns, a
`checklist` and a runnable `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | `clerkMiddleware()` + `<ClerkProvider>` wiring, provider placement inside `<body>`, the `@clerk/nextjs/server` import path, one SDK per app, CLI-owned keys and env files. |
| middleware-and-route-protection | 5 | `proxy.ts` vs `middleware.ts` by Next.js major, middleware as session propagation rather than the boundary, the `createRouteMatcher()` migration, matcher coverage, options and the per-request callback. |
| server-auth-and-actions | 7 | `await auth()`, `auth.protect()` for pages and own status codes for APIs, per-action verification, `currentUser()` cost and field selection, `await clerkClient()`, `<Suspense>` under Cache Components, Pages Router `getAuth()`. |
| client-components-and-hooks | 6 | Client checks are UX only, `<Show>` replacing the removed control components, `isLoaded` gating, `useReverification()`, Organization hooks, catch-all sign-in routes. |
| webhooks-and-user-sync | 4 | `verifyWebhook()` on the raw request, signature-safe body handling, Svix-id idempotency, using the payload with a timestamp check. |
| organizations-and-rbac | 6 | `<OrganizationSwitcher />` and the Active Organization, permission over role, System vs Custom Permissions server-side, tenant keys from `auth()`, Organization metadata, Billing plans and features. |
| security-and-env | 5 | `CLERK_SECRET_KEY` never public, env-driven redirects, machine/OAuth token verification, cookie and handshake model, instance-level abuse protection. |
| v7-migration | 3 | `authMiddleware()` removal, moving server imports onto `/server`, re-auditing middleware on Next.js 16. |
