# Pidzzzz/vigil

The scan reported 1 warning. The review could not say for certain whether it is right.

| | |
|---|---|
| Project | [Pidzzzz/vigil](https://github.com/Pidzzzz/vigil) |
| Commit | [`de055ca`](https://github.com/Pidzzzz/vigil/tree/de055ca8733a3f78989445f9b77349a54c39e981) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 65 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,265 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 933 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 312 | The rule does not concern this place or the installed version |
| **Total** | **1,265** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Pidzzzz__vigil.csv](Pidzzzz__vigil.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-012`, 1 place

| | |
|---|---|
| Rule | `PG-012` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Unclear |

**Problem.** A client acquired with await pool.connect() must be released with client.release(); a leaked handle exhausts the pool and a second release throws.

**Fix.** Call client.release() when done, ideally in a finally block: const client = await pool.connect(); try { ... } finally { client.release(); }.

<details>
<summary>The place</summary>

- [src/worker/index.ts:59](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/worker/index.ts#L59). The client is kept for the whole life of the process on purpose.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| An export or result cannot be read | 4 | Another function builds it. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-018` | [src/app/(app)/actions.ts:57](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/actions.ts#L57) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 2 | `DRIZZLE-018` | [src/app/(app)/actions.ts:67](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/actions.ts#L67) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 3 | `DRIZZLE-018` | [src/db/seed.ts:26](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/db/seed.ts#L26) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 4 | `DRIZZLE-018` | [src/worker/heartbeat.ts:111](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/worker/heartbeat.ts#L111) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 5 | `NEXT-FETCH-001` | [src/app/(app)/layout.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/(app)/monitors/\[id\]/page.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/monitors/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/(app)/page.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/(app)/settings/alerts/page.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/settings/alerts/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/s/\[slug\]/page.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/s/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 11 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/monitors/\[id\]/check/route.ts:8](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/api/monitors/%5Bid%5D/check/route.ts#L8) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/ping/\[token\]/route.ts:8](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/ping/%5Btoken%5D/route.ts#L8) | Unresolved result flow for GET |
| 14 | `NEXT-RSC-001` | [src/app/(app)/layout.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-RSC-001` | [src/app/(app)/monitors/\[id\]/page.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/monitors/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-RSC-001` | [src/app/(app)/page.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-RSC-001` | [src/app/(app)/settings/alerts/page.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/%28app%29/settings/alerts/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-RSC-001` | [src/app/s/\[slug\]/page.tsx:1](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/app/s/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 19 | `PGBOSS-007` | [src/worker/index.ts:77](https://github.com/Pidzzzz/vigil/blob/de055ca8733a3f78989445f9b77349a54c39e981/src/worker/index.ts#L77) | Unresolved argument of pg-boss#PgBoss |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 1 | 689 | 0 | 95 |
| `next` | 15.5.29 | 0 | 61 | 14 | 216 |
| `drizzle-orm` | 0.45.4 | 0 | 127 | 4 | 0 |
| `vitest` | 5.1.2 | 0 | 29 | 0 | 0 |
| `pg-boss` | 12.40.0 | 0 | 12 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 7 | 0 | 0 |
| `react` | 19.3.1 | 0 | 6 | 0 | 0 |
| `better-auth` | 1.7.29 | 0 | 2 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `resend` | 6.41.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **933** | **19** | **312** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 90 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 5 | 4 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 7 | 0 | 81 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 8 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 88 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 5 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 26 | 5 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 10 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 95 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 95 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 95 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 95 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 95 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 95 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 1 | 0 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 11 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 95 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 96 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 11 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 2 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 4 | 0 | 0 |
| [`PGBOSS-004`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160) | 0 | 2 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 1 | 1 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 29 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `resend` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `drizzle-kit`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pidzzzz/vigil.git
cd vigil
git checkout de055ca8733a3f78989445f9b77349a54c39e981
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
