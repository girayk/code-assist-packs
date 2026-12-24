# RhysSullivan/fastergh

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [RhysSullivan/fastergh](https://github.com/RhysSullivan/fastergh) |
| Commit | [`0f1bb5d`](https://github.com/RhysSullivan/fastergh/tree/0f1bb5d2390c184eed7b12d844939bda9a56debf) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 313 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,861 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 279 | The code follows the rule |
| Open | 149 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,432 | The rule does not concern this place or the installed version |
| **Total** | **1,861** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [RhysSullivan__fastergh.csv](RhysSullivan__fastergh.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `BETTER-AUTH-006`, 1 place

| | |
|---|---|
| Rule | `BETTER-AUTH-006` ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `better-auth` 1.4.9 |
| Review | Not reviewed |

**Problem.** genericOAuthClient() was removed from better-auth/client/plugins in 1.7 (absent from src/client/plugins/index.ts); use the standard social client APIs instead.

**Fix.** Remove genericOAuthClient() from your client plugins and call signIn.social({ provider }) / linkSocial().

<details>
<summary>The place</summary>

- [packages/ui/src/lib/auth-client.ts:11](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/ui/src/lib/auth-client.ts#L11)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 90 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 29 | Another function builds it. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| The rendered output cannot be read | 3 | It comes from other components or from a condition. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **149** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/main-site/next.config.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/next.config.ts#L1))

<details>
<summary>All 149 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-003` | [packages/database/convex/auth.ts:203](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/database/convex/auth.ts#L203) | Unresolved argument of better-auth/minimal#betterAuth |
| 2 | `BETTER-AUTH-004` | [packages/database/convex/auth.ts:203](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/database/convex/auth.ts#L203) | Cannot verify better-auth/minimal#betterAuth secret |
| 3 | `BETTER-AUTH-005` | [packages/database/convex/auth.ts:203](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/database/convex/auth.ts#L203) | Cannot verify better-auth/minimal#betterAuth secrets |
| 4 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/runs/\[runId\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/runs/%5BrunId%5D/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/activity/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/activity/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/blob/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/blob/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/%5Bnumber%5D/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/new/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/new/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pull/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pull/%5Bnumber%5D/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pulls/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pulls/page.tsx#L1) | - |
| 14 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/tree/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/tree/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/\[owner\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/page.tsx#L1) | - |
| 16 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/api/auth/\[...all\]/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/auth/%5B...all%5D/route.ts#L1) | - |
| 17 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/api/notifications/sync/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/notifications/sync/route.ts#L1) | - |
| 18 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/api/otel/traces/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/otel/traces/route.ts#L1) | - |
| 19 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/notifications/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/notifications/page.tsx#L1) | - |
| 20 | `NEXT-APP-001` | [apps/main-site/src/app/(main-site)/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/page.tsx#L1) | - |
| 21 | `NEXT-APP-001` | [apps/main-site/src/app/github/setup/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/github/setup/route.ts#L1) | - |
| 22 | `NEXT-APP-001` | [apps/main-site/src/app/internal/admin/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/internal/admin/page.tsx#L1) | - |
| 23 | `NEXT-CACHE-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/page.tsx:18](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/page.tsx#L18) | Unresolved use cache contract |
| 24 | `NEXT-CACHE-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/page.tsx:18](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/page.tsx#L18) | Unresolved use cache contract |
| 25 | `NEXT-CACHE-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/page.tsx:69](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/page.tsx#L69) | Unresolved use cache contract |
| 26 | `NEXT-CACHE-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pulls/page.tsx:18](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pulls/page.tsx#L18) | Unresolved use cache contract |
| 27 | `NEXT-CACHE-001` | [apps/main-site/src/app/(main-site)/\[owner\]/page.tsx:74](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/page.tsx#L74) | Unresolved use cache contract |
| 28 | `NEXT-CACHE-001` | [apps/main-site/src/app/(main-site)/page.tsx:39](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/page.tsx#L39) | Unresolved use cache contract |
| 29 | `NEXT-CONFIG-001` | [apps/main-site/next.config.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 30 | `NEXT-CONFIG-002` | [apps/main-site/next.config.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/next.config.ts#L1) | Unresolved configuration field distDir |
| 31 | `NEXT-CONFIG-003` | [apps/main-site/next.config.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/next.config.ts#L1) | Unresolved configuration field basePath |
| 32 | `NEXT-EXPORT-001` | [apps/main-site/next.config.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/next.config.ts#L1) | Unresolved configuration combination |
| 33 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/page.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/runs/\[runId\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/runs/%5BrunId%5D/page.tsx#L1) | - |
| 35 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/activity/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/activity/page.tsx#L1) | Unresolved view entry |
| 36 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/blob/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/blob/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/%5Bnumber%5D/page.tsx#L1) | - |
| 38 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/new/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/new/page.tsx#L1) | - |
| 39 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/page.tsx#L1) | - |
| 40 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/layout.tsx#L1) | - |
| 41 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/page.tsx#L1) | - |
| 42 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pull/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pull/%5Bnumber%5D/page.tsx#L1) | - |
| 43 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pulls/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pulls/page.tsx#L1) | - |
| 44 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/tree/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/tree/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | - |
| 45 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/\[owner\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/page.tsx#L1) | - |
| 46 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/layout.tsx#L1) | - |
| 47 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/notifications/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/notifications/page.tsx#L1) | - |
| 48 | `NEXT-FETCH-001` | [apps/main-site/src/app/(main-site)/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/page.tsx#L1) | - |
| 49 | `NEXT-FETCH-001` | [apps/main-site/src/app/internal/admin/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/internal/admin/page.tsx#L1) | - |
| 50 | `NEXT-FETCH-001` | [apps/main-site/src/app/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/layout.tsx#L1) | - |
| 51 | `NEXT-FILE-002` | [apps/main-site/src/app/global-error.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/global-error.tsx#L1) | Opaque document markup |
| 52 | `NEXT-GROUP-001` | [apps/main-site/src/app/(main-site)/notifications/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/notifications/page.tsx#L1) | - |
| 53 | `NEXT-GROUP-001` | [apps/main-site/src/app/(main-site)/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/page.tsx#L1) | - |
| 54 | `NEXT-GROUP-001` | [apps/main-site/src/app/internal/admin/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/internal/admin/page.tsx#L1) | - |
| 55 | `NEXT-HANDLER-001` | [apps/main-site/src/app/(main-site)/api/auth/\[...all\]/route.ts:3](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/auth/%5B...all%5D/route.ts#L3) | Unresolved entry GET |
| 56 | `NEXT-HANDLER-001` | [apps/main-site/src/app/(main-site)/api/auth/\[...all\]/route.ts:3](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/auth/%5B...all%5D/route.ts#L3) | Unresolved entry POST |
| 57 | `NEXT-HANDLER-001` | [apps/main-site/src/app/(main-site)/api/notifications/sync/route.ts:14](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/notifications/sync/route.ts#L14) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [apps/main-site/src/app/(main-site)/api/otel/traces/route.ts:14](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/otel/traces/route.ts#L14) | Unresolved result flow for POST |
| 59 | `NEXT-HANDLER-001` | [apps/main-site/src/app/github/setup/route.ts:11](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/github/setup/route.ts#L11) | Unresolved result flow for GET |
| 60 | `NEXT-INSTRUMENT-001` | [apps/main-site/src/instrumentation.ts:3](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/instrumentation.ts#L3) | Unresolved optional hook register |
| 61 | `NEXT-ISR-001` | [apps/main-site/src/app/(main-site)/api/auth/\[...all\]/route.ts:3](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/auth/%5B...all%5D/route.ts#L3) | Unresolved entry GET |
| 62 | `NEXT-ISR-001` | [apps/main-site/src/app/(main-site)/api/auth/\[...all\]/route.ts:3](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/auth/%5B...all%5D/route.ts#L3) | Unresolved entry POST |
| 63 | `NEXT-ISR-001` | [apps/main-site/src/app/(main-site)/api/notifications/sync/route.ts:14](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/notifications/sync/route.ts#L14) | Unsupported invocation path |
| 64 | `NEXT-ISR-001` | [apps/main-site/src/app/(main-site)/api/otel/traces/route.ts:14](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/otel/traces/route.ts#L14) | Unresolved invocation target |
| 65 | `NEXT-ISR-001` | [apps/main-site/src/app/github/setup/route.ts:11](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/github/setup/route.ts#L11) | Unsupported invocation path |
| 66 | `NEXT-LAYOUT-001` | [apps/main-site/src/app/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/layout.tsx#L1) | - |
| 67 | `NEXT-LINK-001` | [packages/ui/src/components/link.tsx:51](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/ui/src/components/link.tsx#L51) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LINK-001` | [packages/ui/src/components/link.tsx:62](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/ui/src/components/link.tsx#L62) | Cannot verify next/link#default href, as |
| 69 | `NEXT-LINK-001` | [packages/ui/src/components/link.tsx:80](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/ui/src/components/link.tsx#L80) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [packages/ui/src/components/link.tsx:95](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/ui/src/components/link.tsx#L95) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LOCALE-001` | [apps/main-site/next.config.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/next.config.ts#L1) | Unresolved configuration combination |
| 72 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/page.tsx#L1) | - |
| 73 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/runs/\[runId\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/runs/%5BrunId%5D/page.tsx#L1) | - |
| 74 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/activity/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/activity/page.tsx#L1) | - |
| 75 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/blob/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/blob/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | - |
| 76 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/%5Bnumber%5D/page.tsx#L1) | - |
| 77 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/new/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/new/page.tsx#L1) | - |
| 78 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/page.tsx#L1) | - |
| 79 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/layout.tsx#L1) | - |
| 80 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/page.tsx#L1) | - |
| 81 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pull/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pull/%5Bnumber%5D/page.tsx#L1) | - |
| 82 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pulls/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pulls/page.tsx#L1) | - |
| 83 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/tree/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/tree/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | - |
| 84 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/\[owner\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/page.tsx#L1) | - |
| 85 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/layout.tsx:8](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/layout.tsx#L8) | - |
| 86 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/notifications/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/notifications/page.tsx#L1) | - |
| 87 | `NEXT-META-001` | [apps/main-site/src/app/(main-site)/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/page.tsx#L1) | - |
| 88 | `NEXT-META-001` | [apps/main-site/src/app/internal/admin/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/internal/admin/page.tsx#L1) | - |
| 89 | `NEXT-META-001` | [apps/main-site/src/app/layout.tsx:8](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/layout.tsx#L8) | - |
| 90 | `NEXT-PROXY-001` | [apps/main-site/src/proxy.ts:4](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/proxy.ts#L4) | - |
| 91 | `NEXT-PROXY-002` | [apps/main-site/src/proxy.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/proxy.ts#L1) | - |
| 92 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/page.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/runs/\[runId\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/runs/%5BrunId%5D/page.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/activity/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/activity/page.tsx#L1) | Unresolved view entry |
| 95 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/blob/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/blob/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | - |
| 96 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/code/file-viewer.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/code/file-viewer.tsx#L1) | - |
| 97 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/%5Bnumber%5D/page.tsx#L1) | - |
| 98 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/new/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/new/page.tsx#L1) | - |
| 99 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/page.tsx#L1) | - |
| 100 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/layout.tsx#L1) | - |
| 101 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/page.tsx#L1) | - |
| 102 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pull/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pull/%5Bnumber%5D/page.tsx#L1) | - |
| 103 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pulls/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pulls/page.tsx#L1) | - |
| 104 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/tree/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/tree/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | - |
| 105 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\[owner\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/page.tsx#L1) | - |
| 106 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/\_components/skeletons.tsx:6](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/_components/skeletons.tsx#L6) | - |
| 107 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/api/auth/\[...all\]/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/auth/%5B...all%5D/route.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/api/notifications/sync/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/notifications/sync/route.ts#L1) | - |
| 109 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/api/otel/traces/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/otel/traces/route.ts#L1) | - |
| 110 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/layout.tsx#L1) | - |
| 111 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/notifications/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/notifications/page.tsx#L1) | - |
| 112 | `NEXT-RSC-001` | [apps/main-site/src/app/(main-site)/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/page.tsx#L1) | - |
| 113 | `NEXT-RSC-001` | [apps/main-site/src/app/github/setup/redirect-state.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/github/setup/redirect-state.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [apps/main-site/src/app/github/setup/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/github/setup/route.ts#L1) | - |
| 115 | `NEXT-RSC-001` | [apps/main-site/src/app/internal/admin/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/internal/admin/page.tsx#L1) | - |
| 116 | `NEXT-RSC-001` | [apps/main-site/src/app/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/layout.tsx#L1) | - |
| 117 | `NEXT-RSC-001` | [apps/main-site/src/instrumentation.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/instrumentation.ts#L1) | - |
| 118 | `NEXT-RSC-001` | [apps/main-site/src/lib/auth-server.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/lib/auth-server.ts#L1) | - |
| 119 | `NEXT-RSC-001` | [apps/main-site/src/lib/server-admin.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/lib/server-admin.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [apps/main-site/src/lib/server-notifications.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/lib/server-notifications.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [apps/main-site/src/lib/server-queries.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/lib/server-queries.ts#L1) | - |
| 122 | `NEXT-RSC-001` | [apps/main-site/src/proxy.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/proxy.ts#L1) | - |
| 123 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/page.tsx#L1) | Unresolved file contract |
| 124 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/actions/runs/\[runId\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/actions/runs/%5BrunId%5D/page.tsx#L1) | Unresolved file contract |
| 125 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/activity/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/activity/page.tsx#L1) | Unresolved file contract |
| 126 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/blob/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/blob/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | Unresolved file contract |
| 127 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/%5Bnumber%5D/page.tsx#L1) | Unresolved file contract |
| 128 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/new/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/new/page.tsx#L1) | Unresolved file contract |
| 129 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/issues/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/issues/page.tsx#L1) | Unresolved file contract |
| 130 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/layout.tsx#L1) | Unresolved file contract |
| 131 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/page.tsx#L1) | Unresolved file contract |
| 132 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pull/\[number\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pull/%5Bnumber%5D/page.tsx#L1) | Unresolved file contract |
| 133 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/pulls/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/pulls/page.tsx#L1) | Unresolved file contract |
| 134 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/tree/\[ref\]/\[\[...path\]\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/tree/%5Bref%5D/%5B%5B...path%5D%5D/page.tsx#L1) | Unresolved file contract |
| 135 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/\[owner\]/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/page.tsx#L1) | Unresolved file contract |
| 136 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/api/auth/\[...all\]/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/auth/%5B...all%5D/route.ts#L1) | Unresolved file contract |
| 137 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/api/notifications/sync/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/notifications/sync/route.ts#L1) | Unresolved file contract |
| 138 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/api/otel/traces/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/api/otel/traces/route.ts#L1) | Unresolved file contract |
| 139 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/layout.tsx#L1) | Unresolved file contract |
| 140 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/notifications/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/notifications/page.tsx#L1) | Unresolved file contract |
| 141 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/(main-site)/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/page.tsx#L1) | Unresolved file contract |
| 142 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/github/setup/route.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/github/setup/route.ts#L1) | Unresolved file contract |
| 143 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/internal/admin/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/internal/admin/page.tsx#L1) | Unresolved file contract |
| 144 | `NEXT-RUNTIME-002` | [apps/main-site/src/app/layout.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/layout.tsx#L1) | Unresolved file contract |
| 145 | `NEXT-SCRIPT-001` | [apps/main-site/src/app/(main-site)/\[owner\]/\[name\]/activity/page.tsx:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/src/app/%28main-site%29/%5Bowner%5D/%5Bname%5D/activity/page.tsx#L1) | Unresolved view entry |
| 146 | `NEXT-TARGET-001` | [apps/main-site/next.config.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/next.config.ts#L1) | Unresolved configuration field target |
| 147 | `NEXT-WORKSPACE-001` | [apps/main-site/next.config.ts:1](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/apps/main-site/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 148 | `RHF-001` | [packages/ui/src/components/form.tsx:39](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/ui/src/components/form.tsx#L39) | Cannot verify react-hook-form#Controller render |
| 149 | `RHF-010` | [packages/ui/src/components/form.tsx:39](https://github.com/RhysSullivan/fastergh/blob/0f1bb5d2390c184eed7b12d844939bda9a56debf/packages/ui/src/components/form.tsx#L39) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 0 | 144 | 1,407 |
| `react` | 19.2.3 | 0 | 264 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 15 | 0 | 5 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 16 |
| `@sentry/node` | 10.32.1 | 0 | 0 | 0 | 4 |
| `better-auth` | 1.4.9 | 1 | 0 | 3 | 0 |
| `react-hook-form` | 7.69.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **279** | **149** | **1,432** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-006`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219) | 1 | 0 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 673 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 19 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 6 | 674 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 36 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 18 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 3 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 4 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 18 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 31 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 22 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 16 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 13 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 29 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 70 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 145 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 2 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 0 | 0 | 2 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 5 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 12 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 10.32.1 (rules cover 11.x), `vitest` 3.2.4 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 102 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@convex-dev/action-cache`, `@convex-dev/aggregate`, `@convex-dev/better-auth`, `@convex-dev/migrations`, `@convex-dev/rate-limiter`, `@convex-dev/workflow`, `@edge-runtime/vm`, `@effect-atom/atom`, `@effect-atom/atom-react`, `@effect/opentelemetry`, `@effect/platform`, `@effect/rpc`, `@effect/vitest`, `@monaco-editor/react`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/otlp-transformer`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/sdk-trace-web`, `@pierre/diffs`, `@primer/octicons-react`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@sentry/nextjs`, `@sentry/opentelemetry`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tanstack/hotkeys`, `@tanstack/react-hotkeys`, `@testing-library/dom`, `@tim-smart/openapi-gen`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript/native-preview`, `@useautumn/convex`, `@vercel/speed-insights`, `@vercel/toolbar`, `@vitest/ui`, `autumn-js`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `convex`, `convex-helpers`, `dayjs`, `effect`, `embla-carousel-react`, `happy-dom`, `husky`, `input-otp`, `lint-staged`, `lucide-react`, `monaco-editor`, `next-themes`, `nuqs`, `postcss`, `postcss-load-config`, `posthog-js`, `posthog-node`, `puppeteer-core`, `react-day-picker`, `react-resizable-panels`, `recharts`, `server-only`, `shiki`, `sonner`, `streamdown`, `tailwind-merge`, `turbo`, `tw-animate-css`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RhysSullivan/fastergh.git
cd fastergh
git checkout 0f1bb5d2390c184eed7b12d844939bda9a56debf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
