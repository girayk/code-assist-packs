# Release evidence for @clerk/nextjs 7.15.3

The npm release metadata for `@clerk/nextjs@7.15.3` has no `gitHead`; the
release is resolved through the annotated tag `@clerk/nextjs@7.15.3`, peeled to
commit `985ed9be05fb3d105bce9fd33563139ee0a60328`. The tag's
`packages/nextjs/package.json` declares version `7.15.3` and
`engines.node >=20.9.0`. The package is published from the monorepo directory
`packages/nextjs`, so every permalink below is rooted at the repository root.

| Rule | Status | Evidence |
| --- | --- | --- |
| CLERK-NEXT-001 | Manifest | The package manifest declares `engines.node: ">=20.9.0"`. The check compares the consumer's declared semver range against that range. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/package.json#L114-L116). |
| CLERK-NEXT-002 | Reproduced | `next build` stops with "Export auth doesn't exist in target module"; through a namespace import `auth is not a function`. `src/index.ts` ends with `export declare const auth: never;` and a doc comment telling the reader to import from `@clerk/nextjs/server`; there is no runtime binding and the root export snapshot lists no `auth`. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/index.ts#L100-L110) and [upstream snapshot](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/__tests__/__snapshots__/exports.test.ts.snap#L3-L63). |
| CLERK-NEXT-003 | Reproduced | `next build` stops with "Export authMiddleware doesn't exist in target module"; through a namespace import both names are not functions. The 6.0.0 changelog entry "Removes deprecated APIs: `authMiddleware()`, `redirectToSignIn()`, and `redirectToSignUp()`"; `src/server/index.ts` exports `clerkMiddleware` and no `authMiddleware`. `withClerkMiddleware` has not existed since v5. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/CHANGELOG.md#L4141-L4238) and [server entry point](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/index.ts#L1-L30). |
| CLERK-NEXT-004 | Reproduced | Each component answers the page with status 500 and the documented error. The three removed control components are stubs that call `throwRemovedControlComponentError`; the 7.7.5 release added the runtime migration errors and 7.8.4 added `@deprecated` tags. The upstream test asserts the exact thrown strings. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/removedControlComponents.ts#L6-L11) and [upstream test](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/__tests__/removedControlComponents.test.ts#L6-L22). |
| CLERK-NEXT-005 | Document | `createRouteMatcher()` calls `deprecated('createRouteMatcher', …)`, which warns once per process and not in production or test, and still returns a matcher; the 7.5.14 changelog entry records the deprecation and the upstream test mocks `@clerk/shared/deprecated` and asserts the message. Advisory because it warns rather than throwing. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) and [upstream test](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/__tests__/routeMatcher.test.ts#L19-L26). `since` is 7.5.14: 7.5.13 has no deprecation. |
| CLERK-NEXT-006 | Document | `auth` is `(async (options?: AuthOptions) => {…}) as AuthFn`. The upstream suite awaits it (`const { getToken } = await auth()`), and the quickstart states the rule verbatim. Advisory: code that keeps the promise and awaits it later works. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) and [upstream usage](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/__tests__/clerkMiddleware.test.ts#L96-L112). |
| CLERK-NEXT-007 | Document | `auth.protect = async (...args: any[]) => {…}`, so the redirect / 404 / 401 is produced inside a promise. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L164-L182) and [upstream usage](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/__tests__/clerkMiddleware.test.ts#L123-L132). |
| CLERK-NEXT-008 | Document | `const clerkClient = async () => {…}` in `src/server/clerkClient.ts`; the factory resolves request-scoped options before returning the client. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/clerkClient.ts#L13-L36). |
| CLERK-NEXT-009 | Document | `export async function currentUser(opts?): Promise<User \| null>`, which calls `clerkClient()).users.getUser(userId)`. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46). |
| CLERK-NEXT-010 | Document | `export async function verifyWebhook(request, options?)` wraps the Svix verifier and rejects when the signature is invalid; the upstream test throws on missing Svix headers. [Source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/webhooks.ts#L50-L57) and [upstream test](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/__tests__/webhooks.test.ts#L48-L58). |
| CLERK-NEXT-011 | Document | The quickstart critical rules include "Use `@clerk/nextjs`, not `@clerk/clerk-react`". Advisory rather than blocking because the browser SDK is a separate package and importing it does not throw by itself. [Source](https://clerk.com/docs/nextjs/getting-started/quickstart.md). |

### Scope and examples

The snippets import from `@clerk/nextjs`, `@clerk/nextjs/server` and
`@clerk/nextjs/webhooks`. `@clerk/nextjs` carries no `condition`-dependent
branching; every rule is a positive misuse or a proven absence, so the fixtures
are literal files.

| Rule | Invalid fixture | Valid neighbour |
| --- | --- | --- |
| CLERK-NEXT-001 | `package.json` with `engines.node: "18.x"` | `engines.node: ">=20.9.0"` |
| CLERK-NEXT-002 | `import { auth } from '@clerk/nextjs'` then `await auth()` | `import { auth } from '@clerk/nextjs/server'` |
| CLERK-NEXT-003 | `import { authMiddleware } from '@clerk/nextjs/server'` then `export default authMiddleware({ publicRoutes: ['/'] })` | `export default clerkMiddleware()` |
| CLERK-NEXT-004 | `<SignedIn><Protect role="admin">…</Protect></SignedIn>` | `<Show when="signed-in">…</Show>` |
| CLERK-NEXT-005 | `const isProtected = createRouteMatcher(['/dashboard(.*)'])` | per-resource `await auth.protect()` |
| CLERK-NEXT-006 | `auth();`, `const { userId } = auth()` | `const { userId } = await auth()` |
| CLERK-NEXT-007 | `auth.protect();` | `await auth.protect();` |
| CLERK-NEXT-008 | `clerkClient();`, `clerkClient().users.getUser(id)` | `const client = await clerkClient()` |
| CLERK-NEXT-009 | `currentUser();`, `currentUser().firstName` | `const user = await currentUser()` |
| CLERK-NEXT-010 | `verifyWebhook(req);`, `verifyWebhook(req).type` | `const evt = await verifyWebhook(req)` |
| CLERK-NEXT-011 | `import { ClerkProvider } from '@clerk/clerk-react'` | `import { ClerkProvider } from '@clerk/nextjs'` |

### Smoke fixtures

Every rule was exercised through the compiled engine (`analyze`) on a synthetic
consumer project that depends on `@clerk/nextjs@7.15.3`: 20 fixtures, one
invalid and one valid neighbour per rule (CLERK-NEXT-005 has a single invalid
fixture because the advisory holds for every call). Invalid fixtures produce
exactly the expected rule ID and valid neighbours produce no findings at all.

## Deferred (engine gap)

| Candidate | Remaining work |
| --- | --- |
| Un-awaited `auth()` bound to a variable | `requireAwait` only fires on a discarded call statement. `const { userId } = auth()` is an assignment, and the engine has no promise-typed binding model, so the most common form of the bug is not detected. |
| Un-awaited `auth.protect` destructured off the Auth object | `auth.protect` resolves through the dotted member name `auth.protect`. `const { protect } = await auth(); protect()` is a different binding path the selector cannot follow. |
| `proxy.ts` vs `middleware.ts` choice | The correct file name depends on the installed `next` major. The `files` tree schema cannot express a role whose file name is selected by a dependency range, so this stays a best practice. |
| `CLERK_SECRET_KEY` in a client bundle | Needs an environment-variable access selector plus a client-boundary projection; the engine indexes neither. |
| `<ClerkProvider>` placement inside `<html>` | JSX parent/child relationships inside the root layout are outside the modelled contracts. |
| Optional catch-all routes for `<SignIn />` | The `files` tree models App Router roles, but "a page whose segment is an optional catch-all must be wrapped in `<Suspense>`" needs both the tree role and a JSX parent check. |
| `createRouteMatcher` pattern coverage | Whether a glob covers the protected routes is a routing-semantics question the engine cannot answer. |
