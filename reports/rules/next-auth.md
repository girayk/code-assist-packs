# Rules for next-auth

This page shows the evidence for each of the 8 rules for `next-auth`. The rules were reviewed for release 4.24.15. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 5 |
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEXTAUTH-001`](#nextauth-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEXTAUTH-002`](#nextauth-002) | Error | Catches known mistakes, decides in real code | 5 | 51 | 0 | 0 | 0 | 15 of 15 |
| [`NEXTAUTH-003`](#nextauth-003) | Error | Catches known mistakes, no decision in real code | 0 | 60 | 0 | 0 | 0 | 6 of 6 |
| [`NEXTAUTH-004`](#nextauth-004) | Warning | Catches known mistakes, decides in real code | 60 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEXTAUTH-005`](#nextauth-005) | Warning | Catches known mistakes, decides in real code | 952 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEXTAUTH-006`](#nextauth-006) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEXTAUTH-007`](#nextauth-007) | Error | Catches known mistakes, decides in real code | 5 | 12 | 0 | 0 | 0 | 6 of 6 |
| [`NEXTAUTH-008`](#nextauth-008) | Warning | Catches known mistakes, decides in real code | 22 | 0 | 0 | 0 | 0 | 6 of 6 |

## NEXTAUTH-001

next-auth 4 renamed the client-side import source to 'next-auth/react'; the published exports map has no ./client entry, so importing 'next-auth/client' fails to resolve at build time. ([source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/package.json#L29-L61))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) with release 4.24.15: 2 of 2, [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) with release 4.24.11: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 4.24.15: 2 of 2).

## NEXTAUTH-002

NextAuth(options) loops over options.providers on every request; an options object without a providers array makes every auth request fail with 'options.providers is not iterable'. ([source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 51 stayed open. The rule reached a decision in 5 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) with release 4.24.15: 5 of 5, [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) with release 4.24.11: 5 of 5, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 4.24.15: 5 of 5).

## NEXTAUTH-003

getToken() throws 'Must pass `req` to JWT getToken()' when no request is supplied; the options reference lists req as required. ([source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 60 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) with release 4.24.15: 2 of 2, [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) with release 4.24.11: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 4.24.15: 2 of 2).

## NEXTAUTH-004

getToken() is async and returns a promise; an awaited-less call leaves the session check on a truthy Promise instead of the decoded token. ([source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 60 checks passed and 0 stayed open. The rule reached a decision in 34 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) with release 4.24.15: 1 of 1, [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) with release 4.24.11: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 4.24.15: 1 of 1).

## NEXTAUTH-005

getServerSession() is declared async and returns Promise&lt;Session \| null>; without await, session.user is undefined and an if (!session) check never stops a signed-out visitor. ([source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 952 checks passed and 0 stayed open. The rule reached a decision in 45 repositories.
- **New projects:** 58 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) with release 4.24.15: 2 of 2, [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) with release 4.24.11: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 4.24.15: 2 of 2).

## NEXTAUTH-006

unstable_getServerSession() is marked @deprecated and logs '`unstable_getServerSession` has been renamed to `getServerSession`.' in non-production environments. ([source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L232-L249))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) with release 4.24.15: 2 of 2, [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) with release 4.24.11: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 4.24.15: 2 of 2).

## NEXTAUTH-007

encode() derives the encryption key from params.secret with no environment fallback; without secret it always throws a TypeError. ([source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 12 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) with release 4.24.15: 2 of 2, [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) with release 4.24.11: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 4.24.15: 2 of 2).

## NEXTAUTH-008

encode() and decode() are async functions that return promises; without await the token is a Promise rather than a JWT string or payload. ([source](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 22 checks passed and 0 stayed open. The rule reached a decision in 8 repositories.
- **Known mistakes:** 6 of 6 caught ([biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) with release 4.24.15: 2 of 2, [omegaup/website-OFMI](https://github.com/omegaup/website-OFMI/tree/9ca137b144d7e1ced3af2c04710ee307a0e374c7) with release 4.24.11: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 4.24.15: 2 of 2).

[All rules](../rules.md)
