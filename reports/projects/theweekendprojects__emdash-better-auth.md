# theweekendprojects/emdash-better-auth

The scan reported no problems. 12 of the 76 checks stayed open.

| | |
|---|---|
| Project | [theweekendprojects/emdash-better-auth](https://github.com/theweekendprojects/emdash-better-auth), "Full authentication for EmDash CMS, powered by Better Auth: email/password + social login, passwordless, 2FA, passkeys, organizations, OIDC provider, Stripe billing, and audit logging, with prebuilt t" |
| Commit | [`c5d80e1`](https://github.com/theweekendprojects/emdash-better-auth/tree/c5d80e18e1532ed8b126c5e85bb3182bf089348b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 94 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 76 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 57 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **76** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [theweekendprojects__emdash-better-auth.csv](theweekendprojects__emdash-better-auth.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/auth.ts:516](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/auth.ts#L516) | Cannot verify better-auth#betterAuth secret |
| 2 | `TQ-QUERY-002` | [src/ui/AccountView.tsx:233](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AccountView.tsx#L233) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 3 | `TQ-QUERY-002` | [src/ui/AuditLogView.tsx:315](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AuditLogView.tsx#L315) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 4 | `TQ-QUERY-002` | [src/ui/AuthView.tsx:365](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AuthView.tsx#L365) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 5 | `TQ-QUERY-012` | [src/ui/dashboard/data.ts:48](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/dashboard/data.ts#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 6 | `TQ-QUERY-012` | [src/ui/dashboard/data.ts:71](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/dashboard/data.ts#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 7 | `TQ-QUERY-013` | [src/ui/AccountView.tsx:62](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AccountView.tsx#L62) | A condition decides whether @tanstack/react-query#QueryClient runs |
| 8 | `TQ-QUERY-013` | [src/ui/AccountView.tsx:64](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AccountView.tsx#L64) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 9 | `TQ-QUERY-013` | [src/ui/AuditLogView.tsx:50](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AuditLogView.tsx#L50) | A condition decides whether @tanstack/react-query#QueryClient runs |
| 10 | `TQ-QUERY-013` | [src/ui/AuditLogView.tsx:52](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AuditLogView.tsx#L52) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 11 | `TQ-QUERY-013` | [src/ui/AuthView.tsx:54](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AuthView.tsx#L54) | A condition decides whether @tanstack/react-query#QueryClient runs |
| 12 | `TQ-QUERY-013` | [src/ui/AuthView.tsx:56](https://github.com/theweekendprojects/emdash-better-auth/blob/c5d80e18e1532ed8b126c5e85bb3182bf089348b/src/ui/AuthView.tsx#L56) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.104.1 | 0 | 41 | 11 | 0 |
| `react` | 19.3.0, 19.3.1 | 0 | 11 | 0 | 0 |
| `stripe` | 22.6.2 | 0 | 0 | 0 | 6 |
| `better-auth` | 1.7.25 | 0 | 1 | 1 | 1 |
| `astro` | 7.4.13 | 0 | 2 | 0 | 0 |
| `@tanstack/react-table` | 9.2.6 | 0 | 1 | 0 | 0 |
| `kysely` | 0.29.6 | 0 | 1 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0, 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **57** | **12** | **7** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 3 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 22.6.2 (rules cover 23.x).
- **No matching code.** The rules for `@tanstack/react-form`, `react-dom`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/cloudflare`, `@astrojs/react`, `@better-auth-ui/core`, `@better-auth-ui/heroui`, `@better-auth-ui/react`, `@better-auth/api-key`, `@better-auth/kysely-adapter`, `@better-auth/oauth-provider`, `@better-auth/passkey`, `@better-auth/stripe`, `@cloudflare/workers-types`, `@emdash-cms/cloudflare`, `@fontsource-variable/inter`, `@gravity-ui/icons`, `@heroui/react`, `@heroui/styles`, `@internationalized/date`, `@tailwindcss/cli`, `@tanstack/react-store`, `@types/node`, `@types/react`, `@types/react-dom`, `better-auth-audit-logs`, `bowser`, `clsx`, `emdash`, `kysely-d1`, `next-themes`, `tailwind-merge`, `typescript`, `ulidx`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/theweekendprojects/emdash-better-auth.git
cd emdash-better-auth
git checkout c5d80e18e1532ed8b126c5e85bb3182bf089348b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
