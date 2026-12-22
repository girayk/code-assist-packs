# Release evidence for next-auth 4.24.15

The npm release metadata for `next-auth@4.24.15` has no `gitHead`; the release is
resolved through the lightweight tag `next-auth@4.24.15`, which points at commit
`d857eec560fb99c8b18d3b22a2693b849a62d1c3`. That commit's
`packages/next-auth/package.json` declares version `4.24.15`. The package is
published from the monorepo directory `packages/next-auth`, so every permalink
below is rooted at the repository root.

The published package declares **no** `engines` field, which is why this pack has
no manifest engine rule. The monorepo root `package.json` declares
`engines.node: "^12.19.0 || ^14.15.0 || ^16.13.0 || ^18.12.0"` for its own
development toolchain; treating that as a consumer requirement would be a false
claim, so it is recorded in [sdk-contracts.md](sdk-contracts.md) instead.

| Rule | Status | Evidence |
| --- | --- | --- |
| NEXTAUTH-001 | Reproduced | `next build` stops with `Module not found: Can't resolve 'next-auth/client'`. The v4 upgrade guide states the client-side import source was renamed from `next-auth/client` to `next-auth/react`, and the published exports map exposes `.`, `./adapters`, `./jwt`, `./react`, `./next`, `./middleware`, `./providers/*` and `./client/_utils` — there is no `./client` entry. [Exports map](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/package.json#L29-L61) and [upgrade guide](https://next-auth.js.org/getting-started/upgrade-v4). |
| NEXTAUTH-002 | Reproduced | `assertConfig` loops over `options.providers` on every request, so an options object without a `providers` array answers every auth request with 500, `TypeError: options.providers is not iterable`. [Source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101). |
| NEXTAUTH-003 | Reproduced | `if (!req) throw new Error("Must pass \`req\` to JWT getToken()")`, and the options reference lists `req` as required for the helper. Run with the package: the call always rejects with this message. [Source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) and [options reference](https://next-auth.js.org/configuration/options). |
| NEXTAUTH-004 | Document | `getToken` is declared `async` and returns `Promise<R extends true ? string : JWT \| null>`; the upstream tests await it. [Source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120). |
| NEXTAUTH-005 | Document | `export async function getServerSession(...): Promise<R \| null>` with the two-branch RSC/API-route implementation. [Source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231). |
| NEXTAUTH-006 | Document | `/** @deprecated renamed to getServerSession */` on `unstable_getServerSession`, which logs the rename warning once outside production. Advisory: it warns rather than throwing. [Source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L232-L249). |
| NEXTAUTH-007 | Reproduced | `encode` destructures `secret` from its params with no environment fallback and feeds it into `getDerivedEncryptionKey`, which throws `TypeError: "ikm"" must be an instance of Uint8Array or a string`. `decode` does the same only when a token is present; without one it returns `null`, so the rule does not cover it. [Source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39). |
| NEXTAUTH-008 | Document | Both `encode` and `decode` are `async` functions returning promises. [Source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39). |

### Scope and examples

The snippets import from `next-auth`, `next-auth/next`, `next-auth/jwt`,
`next-auth/react` and `next-auth/middleware`. `NextAuth` is called in its
single-argument `NextAuth(options)` form; the three-argument
`NextAuth(req, res, options)` form is explicitly tolerated by the
`whenArg: { argument: 1, absent: true }` guard on NEXTAUTH-002.

| Rule | Invalid fixture | Valid neighbour |
| --- | --- | --- |
| NEXTAUTH-001 | `import { signIn } from 'next-auth/client'` | `import { signIn } from 'next-auth/react'` |
| NEXTAUTH-002 | `NextAuth({ secret })` with no `providers` | `NextAuth({ providers: [GitHubProvider({...})] })` |
| NEXTAUTH-003 | `getToken({ secret })` | `getToken({ req, secret })` |
| NEXTAUTH-004 | bare `getToken({ req })` statement | `const token = await getToken({ req })` |
| NEXTAUTH-005 | bare `getServerSession(authOptions)` statement | `const s = await getServerSession(authOptions)` |
| NEXTAUTH-006 | `await unstable_getServerSession(authOptions)` | `await getServerSession(authOptions)` |
| NEXTAUTH-007 | `await encode({ token })` | `await encode({ token, secret })` |
| NEXTAUTH-008 | bare `encode({ token, secret })` statement | `await encode({ token, secret })` |

### Smoke fixtures

Every rule was exercised through the compiled engine (`analyze`) on a synthetic
consumer project that depends on `next-auth@4.24.15`: 15 fixtures covering each
rule's invalid form, a valid neighbour, and the three-argument `NextAuth(req,
res, options)` form to prove NEXTAUTH-002 does not fire on it. Invalid fixtures
produce exactly the expected rule ID and valid neighbours produce no findings.

## Deferred (engine gap)

| Candidate | Remaining work |
| --- | --- |
| Credentials provider with `session.strategy: 'database'` | A cross-field constraint: the rule would need to see that `providers` contains a credentials entry *and* that `session.strategy` is `'database'`. `checks` compares one field against a literal, so sibling-field relations are not expressible. |
| Email provider without an adapter | Same cross-field limitation: an email entry in `providers` requires an `adapter` key on the same object. |
| `import { NextAuth } from 'next-auth'` | The named export does not exist: `next build` stops with `NextAuth) is not a function`, and Node.js rejects the import with a SyntaxError. A selector for one named import can cover it; no rule exists yet. |
| `NextAuth(options)` where `options` is a variable | The `whenArg`/`fields` projections only read statically visible object literals. `NextAuth(readOptions())` is left unresolved rather than flagged. |
| `useSession` outside `<SessionProvider>` | Needs JSX ancestor analysis for the provider tree. |
| `runtime = 'edge'` on the auth route | Route segment config belongs to the Next.js pack; combining it with a next-auth dependency needs a cross-pack composition rule. |
| Environment completeness | `NEXTAUTH_SECRET`, `NEXTAUTH_URL` and the provider variables are deployment configuration outside the static file model. |
