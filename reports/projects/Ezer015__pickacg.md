# Ezer015/pickacg

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [Ezer015/pickacg](https://github.com/Ezer015/pickacg) |
| Commit | [`f687db5`](https://github.com/Ezer015/pickacg/tree/f687db56aa5deff869abc148401e26bd0c8b6de4) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 44 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 308 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 54 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 239 | The rule does not concern this place or the installed version |
| **Total** | **308** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ezer015__pickacg.csv](Ezer015__pickacg.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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

- [lib/auth-client.ts:6](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/lib/auth-client.ts#L6)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 4 | Another function builds it. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/advanced-filter.tsx:340](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L340) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [components/advanced-filter.tsx:340](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L340) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [components/advanced-filter.tsx:361](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L361) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [components/advanced-filter.tsx:362](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L362) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-009` | [components/advanced-filter.tsx:340](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L340) | Unresolved argument of date-fns#parseISO |
| 6 | `DATEFNS-009` | [components/advanced-filter.tsx:340](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L340) | Unresolved argument of date-fns#parseISO |
| 7 | `DATEFNS-009` | [components/advanced-filter.tsx:351](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L351) | Unresolved argument of date-fns#parseISO |
| 8 | `DATEFNS-009` | [components/advanced-filter.tsx:353](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L353) | Unresolved argument of date-fns#parseISO |
| 9 | `DATEFNS-009` | [components/advanced-filter.tsx:354](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/components/advanced-filter.tsx#L354) | Unresolved argument of date-fns#parseISO |
| 10 | `DATEFNS-012` | [app/actions.ts:323](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/app/actions.ts#L323) | Cannot verify date-fns#eachDayOfInterval start, end |
| 11 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:4](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 12 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:4](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 13 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:4](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 14 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:4](https://github.com/Ezer015/pickacg/blob/f687db56aa5deff869abc148401e26bd0c8b6de4/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.0.8 | 0 | 19 | 4 | 238 |
| `react` | 19.2.0 | 0 | 17 | 0 | 0 |
| `zod` | 4.1.13 | 0 | 15 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 1 | 10 | 0 |
| `better-auth` | 1.4.9 | 1 | 2 | 0 | 1 |
| `graphql` | 16.12.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.17 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **54** | **14** | **239** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-006`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219) | 1 | 0 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 4 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 5 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 2 | 0 | 108 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 2 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 110 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 4 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 3 | 0 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 3 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 8 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.12.0 (rules cover 17.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@neondatabase/serverless`, `@radix-ui/react-avatar`, `@radix-ui/react-collapsible`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@urql/next`, `@vercel/analytics`, `babel-plugin-react-compiler`, `baseline-browser-mapping`, `class-variance-authority`, `clsx`, `date-fns-tz`, `eslint`, `eslint-config-next`, `eslint-plugin-react-hooks`, `lucide-react`, `next-themes`, `nuqs`, `react-day-picker`, `react-icons`, `react-intersection-observer`, `sonner`, `swr`, `tailwind-merge`, `tw-animate-css`, `typescript`, `urql`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ezer015/pickacg.git
cd pickacg
git checkout f687db56aa5deff869abc148401e26bd0c8b6de4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
