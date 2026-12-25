# aitit-inc/leadace

The scan reported no problems. 15 of the 1,233 checks stayed open.

| | |
|---|---|
| Project | [aitit-inc/leadace](https://github.com/aitit-inc/leadace) |
| Commit | [`54b0f80`](https://github.com/aitit-inc/leadace/tree/54b0f80375b4f1391176180eea97a927b4b99853) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 459 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,233 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,191 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **1,233** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aitit-inc__leadace.csv](aitit-inc__leadace.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [backend/src/services/inbox-test.ts:370](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/services/inbox-test.ts#L370) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-005` | [backend/src/services/loop/change.ts:50](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/services/loop/change.ts#L50) | Unresolved argument of drizzle-orm#sql.join |
| 3 | `DRIZZLE-005` | [backend/src/services/loop/change.ts:62](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/services/loop/change.ts#L62) | Unresolved argument of drizzle-orm#sql.join |
| 4 | `DRIZZLE-005` | [backend/src/services/loop/change.ts:66](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/services/loop/change.ts#L66) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [backend/src/services/loop/observe.ts:737](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/services/loop/observe.ts#L737) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-005` | [backend/src/services/project-settings.ts:269](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/services/project-settings.ts#L269) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-005` | [backend/src/services/responses.ts:788](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/services/responses.ts#L788) | Unresolved argument of drizzle-orm#sql.join |
| 8 | `DRIZZLE-014` | [backend/src/api/middleware/auth.ts:76](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/api/middleware/auth.ts#L76) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 9 | `JOSE-007` | [backend/src/auth/verify-jwt.ts:29](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/auth/verify-jwt.ts#L29) | A condition decides whether jose#createRemoteJWKSet runs |
| 10 | `JOSE-009` | [backend/src/auth/verify-jwt.ts:29](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/auth/verify-jwt.ts#L29) | A condition decides whether jose#createRemoteJWKSet runs |
| 11 | `JOSE-011` | [backend/src/mcp/oauth.ts:706](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/mcp/oauth.ts#L706) | Unresolved argument of jose#SignJWT |
| 12 | `OPENAI-008` | [backend/src/services/llm/openai.ts:487](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/services/llm/openai.ts#L487) | Unresolved argument of openai#default |
| 13 | `VITE-007` | [frontend/svelte.config.js:9](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/frontend/svelte.config.js#L9) | Unresolved argument of vite#loadEnv |
| 14 | `ZOD-027` | [backend/src/tools/declarations.ts:11](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/tools/declarations.ts#L11) | Unresolved argument of zod#z.object |
| 15 | `ZOD-027` | [backend/src/tools/declarations.ts:21](https://github.com/aitit-inc/leadace/blob/54b0f80375b4f1391176180eea97a927b4b99853/backend/src/tools/declarations.ts#L21) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 1,128 | 2 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 45 | 8 | 0 |
| `@sveltejs/kit` | 2.70.3 | 0 | 0 | 0 | 25 |
| `openai` | 7.19.0 | 0 | 11 | 1 | 1 |
| `jose` | 6.2.3 | 0 | 6 | 3 | 0 |
| `vite` | 8.1.4 | 0 | 1 | 1 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 1 |
| `@supabase/supabase-js` | 2.110.2 | 0 | 0 | 0 | 0 |
| `hono` | 4.13.3 | 0 | 0 | 0 | 0 |
| `svelte` | 5.56.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,191** | **15** | **27** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 37 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 1 | 7 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 3 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 3 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 5 | 0 | 1 |
| [`OPENAI-008`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L676-L681) | 0 | 0 | 1 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 13 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 4 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 4 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 0 | 0 | 2 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 0 | 0 | 2 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 8 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 4 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 236 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 107 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 117 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 645 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.3 (rules cover 3.x), `hono` 4.13.3 (rules cover 5.x), `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `@supabase/supabase-js`, `svelte`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@hono/zod-validator`, `@lucide/svelte`, `@modelcontextprotocol/sdk`, `@sentry/cloudflare`, `@stripe/stripe-js`, `@supabase/ssr`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-cloudflare`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/node`, `drizzle-kit`, `drizzle-zod`, `marked`, `playwright-core`, `postgres`, `svelte-check`, `tsx`, `typescript`, `unpdf`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aitit-inc/leadace.git
cd leadace
git checkout 54b0f80375b4f1391176180eea97a927b4b99853
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
