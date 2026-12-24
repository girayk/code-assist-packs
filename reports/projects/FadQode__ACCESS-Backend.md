# FadQode/ACCESS-Backend

The scan reported no problems. 2 of the 61 checks stayed open.

| | |
|---|---|
| Project | [FadQode/ACCESS-Backend](https://github.com/FadQode/ACCESS-Backend) |
| Commit | [`1306fd8`](https://github.com/FadQode/ACCESS-Backend/tree/1306fd89a041ac23f221f997f9bf6d66aee7acaf) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 229 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 61 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 38 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **61** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FadQode__ACCESS-Backend.csv](FadQode__ACCESS-Backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [src/integrations/supabase/supabase.client.ts:16](https://github.com/FadQode/ACCESS-Backend/blob/1306fd89a041ac23f221f997f9bf6d66aee7acaf/src/integrations/supabase/supabase.client.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-003` | [src/integrations/supabase/supabase.client.ts:16](https://github.com/FadQode/ACCESS-Backend/blob/1306fd89a041ac23f221f997f9bf6d66aee7acaf/src/integrations/supabase/supabase.client.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.2 | 0 | 35 | 0 | 0 |
| `elysia` | 1.4.28 | 0 | 2 | 0 | 21 |
| `@supabase/supabase-js` | 2.110.0 | 0 | 1 | 2 | 0 |
| **Total** | | **0** | **38** | **2** | **21** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 18 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 17 | 0 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 21 |
| [`ELYSIA-006`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L678-L678) | 0 | 2 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysia/openapi`, `@elysiajs/cors`, `@elysiajs/jwt`, `@scalar/api-reference`, `@types/bun`, `bun-types`, `drizzle-kit`, `postgres`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FadQode/ACCESS-Backend.git
cd ACCESS-Backend
git checkout 1306fd89a041ac23f221f997f9bf6d66aee7acaf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
