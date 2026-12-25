# Rules for @clerk/nextjs

This page shows the evidence for each of the 11 rules for `@clerk/nextjs`. The rules were reviewed for release 7.15.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 7 |
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`CLERK-NEXT-001`](#clerk-next-001) | Warning | Catches known mistakes, decides in real code | 4 | 0 | 0 | 0 | 0 | 4 of 4 |
| [`CLERK-NEXT-002`](#clerk-next-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 16 of 16 |
| [`CLERK-NEXT-003`](#clerk-next-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 24 of 24 |
| [`CLERK-NEXT-004`](#clerk-next-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 20 of 20 |
| [`CLERK-NEXT-005`](#clerk-next-005) | Warning | Confirmed in real code | 0 | 0 | 4 | 0 | 0 | 2 of 2 |
| [`CLERK-NEXT-006`](#clerk-next-006) | Warning | Catches known mistakes, decides in real code | 444 | 0 | 0 | 0 | 0 | 4 of 4 |
| [`CLERK-NEXT-007`](#clerk-next-007) | Warning | Catches known mistakes, decides in real code | 50 | 0 | 0 | 0 | 0 | 4 of 4 |
| [`CLERK-NEXT-008`](#clerk-next-008) | Warning | Catches known mistakes, decides in real code | 37 | 0 | 0 | 0 | 0 | 4 of 4 |
| [`CLERK-NEXT-009`](#clerk-next-009) | Warning | Catches known mistakes, decides in real code | 22 | 0 | 0 | 0 | 0 | 4 of 4 |
| [`CLERK-NEXT-010`](#clerk-next-010) | Warning | Catches known mistakes, decides in real code | 7 | 0 | 0 | 0 | 0 | 4 of 4 |
| [`CLERK-NEXT-011`](#clerk-next-011) | Warning | Catches known mistakes, decides in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |

## CLERK-NEXT-001

The consumer Node.js engine declaration must overlap the range supported by @clerk/nextjs 7.15.3, whose package manifest declares engines.node >=20.9.0. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/package.json#L114-L116))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 4 of 4 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 1 of 1, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 1 of 1, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 1 of 1, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 1 of 1).

## CLERK-NEXT-002

@clerk/nextjs does not export auth() from the package root; the root module only declares `export declare const auth: never` and the published root export list omits it, so calling it from '@clerk/nextjs' fails at runtime. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/index.ts#L100-L110))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 16 of 16 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 4 of 4, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 4 of 4, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 4 of 4, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 4 of 4).

## CLERK-NEXT-003

authMiddleware() was removed in @clerk/nextjs 6.0.0 and withClerkMiddleware() was removed in v5; neither is exported by @clerk/nextjs 7, so the call is undefined at runtime. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/CHANGELOG.md#L4141-L4238))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 24 of 24 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 6 of 6, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 6 of 6, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 6 of 6, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 6 of 6).

## CLERK-NEXT-004

&lt;SignedIn>, &lt;SignedOut> and &lt;Protect> were removed in Clerk Core 3 (@clerk/nextjs@7.0.0); the remaining stubs throw 'Clerk: &lt;…> is not available in @clerk/nextjs Core 3' when rendered. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/removedControlComponents.ts#L6-L11))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 20 of 20 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 5 of 5, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 5 of 5, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 5 of 5, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 5 of 5).

## CLERK-NEXT-005

createRouteMatcher() is deprecated since 7.5.14: it emits a deprecation warning and middleware-based path matching can diverge from how Next.js routes requests. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42))

- **Verdict:** Confirmed in real code.
- **Applies from** release 7.5.14 on.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Findings:** 4 right.
- **Corrected:** with v2026.12.24, 6 findings were wrong. Now it is 0.
- **Known mistakes:** 2 of 2 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 1 of 1, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 1 of 1).
- **Not counted:** 2 tries, because the rule starts with release 7.5.14.

## CLERK-NEXT-006

auth() is async in the App Router; reading userId or isAuthenticated off the un-awaited promise yields undefined. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 444 checks passed and 0 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 20 decisions, no findings.
- **Known mistakes:** 4 of 4 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 1 of 1, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 1 of 1, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 1 of 1, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 1 of 1).

## CLERK-NEXT-007

auth.protect() is an async function; without await the redirect, 404 or 401 it produces never happens. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L164-L182))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 50 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 4 of 4 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 1 of 1, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 1 of 1, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 1 of 1, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 1 of 1).

## CLERK-NEXT-008

clerkClient is an async factory; without await the result is a Promise and .users/.organizations/.sessions are undefined. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/clerkClient.ts#L13-L36))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 37 checks passed and 0 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 4 of 4 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 1 of 1, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 1 of 1, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 1 of 1, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 1 of 1).

## CLERK-NEXT-009

currentUser() is an async helper that calls the Backend API; without await the result is a Promise and not a User. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 22 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 23 decisions, no findings.
- **Known mistakes:** 4 of 4 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 1 of 1, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 1 of 1, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 1 of 1, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 1 of 1).

## CLERK-NEXT-010

verifyWebhook() returns a promise that rejects when the Svix signature does not verify; an un-awaited call skips the verification entirely. ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/webhooks.ts#L50-L57))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7 checks passed and 0 stayed open. The rule reached a decision in 5 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 4 of 4 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 1 of 1, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 1 of 1, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 1 of 1, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 1 of 1).

## CLERK-NEXT-011

The quickstart requires @clerk/nextjs for Next.js apps; @clerk/clerk-react is the browser-only SDK with no clerkMiddleware() or server auth(). ([source](https://clerk.com/docs/nextjs/getting-started/quickstart.md))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **New projects:** 13 decisions, 13 findings: 13 wrong. The rule was corrected afterwards.
- **Known mistakes:** 6 of 6 caught ([eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) with release 7.5.22: 1 of 1, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 7.0.8: 2 of 2, [khilesh321/toolix-ai](https://github.com/khilesh321/toolix-ai/tree/8b0e388f5ae3c90595f0bca0f25c35fae19b26ac) with release 7.0.5: 1 of 1, [ashutoshshelar2409-prog/Expense-Tracker](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) with release 7.8.2: 2 of 2).

Every finding with its verdict is listed in [clerk-nextjs.csv](clerk-nextjs.csv).

[All rules](../rules.md)
